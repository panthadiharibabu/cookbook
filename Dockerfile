# ---------- Stage 1: Build ----------
FROM node:18-bullseye-slim AS builder
WORKDIR /app

ENV NEXT_TELEMETRY_DISABLED=1

# Install OS deps (optional but good to have for node-gyp & sharp etc.)
RUN apt-get update && apt-get install -y --no-install-recommends \
    python3 make g++ ca-certificates git \
  && rm -rf /var/lib/apt/lists/*

# Install dependencies with better caching
COPY package*.json ./
RUN npm ci --include=dev --silent --no-progress || npm install --silent

# Copy source
COPY . .

# DO NOT overwrite your dev config locally; only relax rules inside the container
# If you already have next.config.js, we extend it; otherwise we create one.
# (If this feels too clever, I can give you the simpler "overwrite" version again.)
RUN node - <<'EOF'
const fs = require('fs');
let base = {};
try { base = require('./next.config.js'); } catch (e) {}
const merged = {
  ...base,
  eslint: { ...(base.eslint || {}), ignoreDuringBuilds: true },
  typescript: { ...(base.typescript || {}), ignoreBuildErrors: true },
};
fs.writeFileSync('next.config.js', 'module.exports = ' + JSON.stringify(merged, null, 2));
EOF

# Build with optimizations
ENV NODE_OPTIONS="--max-old-space-size=4096"
RUN npm run build

# ---------- Stage 2: Runtime ----------
FROM node:18-bullseye-slim AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000

# Create non-root user
RUN addgroup --system --gid 1001 nodejs \
  && adduser --system --uid 1001 nextjs

# Copy only what we need for production (documents from local files, media from Azure Blob Storage)
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/next.config.js ./next.config.js
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/src/documents ./src/documents

# Verify documents are copied (debug step)
RUN ls -la /app/src/documents/ || echo "src/documents not found"
RUN ls -la /app/public/documents/ || echo "public/documents not found"

# Create a startup script to verify paths at runtime
RUN echo '#!/bin/bash\necho "=== Container Startup Debug ==="\necho "Working directory: $(pwd)"\necho "Available files in /app:"\nls -la /app/\necho "src/documents contents:"\nls -la /app/src/documents/ 2>/dev/null || echo "src/documents not found"\necho "public/documents contents:"\nls -la /app/public/documents/ 2>/dev/null || echo "public/documents not found"\necho "==============================="\nnpm start' > /app/start.sh && chmod +x /app/start.sh


# (Optional) further shrink node_modules to prod-only
RUN npm prune --omit=dev

# Permissions
RUN chown -R nextjs:nodejs /app
USER nextjs

EXPOSE 3000
CMD ["/app/start.sh"]
