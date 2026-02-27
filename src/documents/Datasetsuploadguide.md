---
title: "Datasets Upload Guide"
description: "Use this guide to understand which dataset file formats are accepted for uploading to the AgenThink AI platform."
author: "Haribabu"
date: "2025-10-14"
category: "Guides"
tags: ["Guides", "Upload guides"]
---

# Dataset – Upload Guide

---

#### Purpose

Use this guide to understand which dataset file formats are accepted for uploading to the AgenThink AI platform. It ensures that your datasets are compatible with training and inference thinkflows and that the upload process is efficient and error-free.
---

#### Prepare the Required Dataset Files

The AgenThink AI platform supports the following file types, organized by data category:

| Category   | Supported File Extensions                          | Use Cases                                           |
|-------------|----------------------------------------------------|----------------------------------------------------|
| **Text**        | `.csv`, `.tsv`, `.txt`, `.json`, `.xml`, `.sgm`, `.xlsx`        | Structured/tabular data, configuration files, labels. |
| **Image**       | `.jpeg`, `.jpg`, `.png`, `.gif`, `.bmp`, `.tiff`              | Computer vision, classification, image analysis.     |
| **Audio**       | `.wav`, `.flac`                                       | Audio processing, speech recognition.                |
| **Video**       | `.mp4`, `.avi`                                        | Video classification, frame-level analysis.          |
| **Compressed** | `.zip`, `.tar`                                        | Archive multiple related files for batch upload.     |

---

#### Organize Your Files

- Place related dataset files in a dedicated folder before upload.

- For multiple files, compress them into a single `.zip` or `.tar` file to simplify the upload process.

- Use clear, consistent file names like **training_data.csv** or **labels.json**. 

#### Upload Process

1. Go to the **Upload Files** section in the Dataset panel.
2. Click or drag and drop the dataset files into the upload area.
3. Verify that the selected files are displayed in the upload preview list.
4. Click **Upload** to complete the process.
---

#### Do's & Don'ts

**Do's**

- Use clear and descriptive file names.
- Validate your files before uploading using checksum tools or data previewers.
- Prefer `.csv` format for tabular datasets to ensure compatibility.

**Don'ts**

- Do not upload unsupported file types. Refer to the supported formats table above.
- Do not exceed the file size limit of **50 GB**.
- Do not upload executable (e.g., `.exe`, `.bat`) or encrypted files.
---

#### Tips / Notes:

- Compress datasets using `.zip` or `.tar` if they contain multiple files.
- Keep a consistent file naming structure to make datasets easier to manage.
- Document your dataset structure in a `README.md` file for future reference (optional).
---
