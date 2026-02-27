---
title: "Gmail Tool"
description: "The Gmail Tool brings Gmail functionality directly into your AgenThink workspace."
author: "Haribabu"
date: "2025-09-19"
category: "User - guide"
tags: ["User guide"]
---

# Gmail Tool

---

### 1. Introduction

The Gmail Tool brings Gmail functionality directly into your AgenThink workspace. You can send, read, label,
forward, and manage emails without switching apps or writing code.

**Why this matters**

Automate Gmail tasks in your Thinkflows to save time, reduce manual effort, and maintain organization within your Thinkflows.

**Who should use this tool?**

Creators, teams, daily users, and businesses that want to integrate Gmail into their automated flows.


---

### 2. Prerequisites

Before you begin, ensure you have:

- A valid **Gmail account**.
- An active **AgenThink account** with **Creator** access.
- Gmail API credentials (Client ID, Client Secret, and Redirect URL) created in **Google Cloud Console**.
- Gmail API enabled in your Google project.

{% callout type="warning" %}
**Warning**: You cannot connect Gmail to AgenThink without valid Gmail API credentials.
{% /callout %}

---

### 3. Accessing the Gmail Tool

1. Sign in to your **AgenThink** account.
2. In the top-right corner, open your **profile menu** and switch to the **Creator** role.
3. From the dashboard, select **Agentic Playground**.
4. Click **New Thinkflow**.
5. Enter a **Name** and **Description**, then click **Save**.
6. A new **Canvas** will appear.
7. Click **Add Components**, in the search box, type **Gmail Tool**.
8. Drag and drop the **Gmail Tool** onto the canvas.

{% callout type="info" %}
**Note**: Use the search box in **Add Components** to find the Gmail Tool quickly.
{% /callout %}

---

### 4. Enable and Configure Gmail API in Google Cloud Console

#### Step 1: Enable the Gmail API

1. Go to [**Google Cloud Console**](https://console.cloud.google.com/welcome/new).
2. Sign in with your Gmail account.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758283873358-Screenshot%202025-09-01%20112704.png" alt="Description" /%}


3. In the search bar, type **Gmail API**.
4. Select **Gmail API** → **Enable**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758284011458-gmail%20enable.png" alt="Description"/%}

{% callout type="warning" %}
**Caution**: Ensure you enable the API for the correct Google project linked to your AgenThink Thinkflow.
{% /callout %}

---

#### Step 2: Configure the OAuth Consent Screen

1. After you enable the Gmail API, Google Cloud Console redirects you to the **Credentials** page.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758284147271-credentials.png" alt="Description"/%}

2. On the warning callout, select **Configure consent screen**.
3. On the **OAuth Overview** page, click **Get Started**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758284232518-get%20started.png" alt="Description"/%}

4. The **Project Configuration** page appears.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758284332742-app%20info.png" alt="Description"/%}

6. Fill in the **App Information**:
  - **App name**
  - **User support email**
7. Under **Audience**, select **External** → **Next**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758284453383-Audience.png" alt="Description"/%}

8. Under **Contact Information**, enter your email address → **Next**.
9. In the **Finish** section, select the check box to agree to the **Google API Services: User Data Policy**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758284515651-finish.png" alt="Description"/%}


10. Click **Continue** → **Create**.
11. The system redirects you to the **OAuth Overview** page.

{% callout type="info" %}
**Note**: Google requires you to complete the consent screen setup before creating **OAuth credentials**.
{% /callout %}

---

#### Step 3: Create OAuth Credentials

1. In the search bar, type **Credentials** and open the page.
2. Select **Create Credentials**, select **OAuth Client ID**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758284789779-create%20credentials.png" alt="Description"/%}

3. Under **Application type**, select **Web application**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758285992770-web%20application.png" alt="Description"/%}

4. Switch to the **AgenThink platform**:
  - Open the **Gmail Tool Flow**.
  - Copy the **Redirect URL** shown in the Gmail Tool.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762172034849-redirect%20URL1.png" alt="Description"/%}

5. Return to Google Cloud Console and paste the copied URL under **Authorized Redirect URLs**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758285385158-paste%20url.png" alt="Description"/%}

6. Click **Create**.
7. Copy the **Client ID** and **Client Secret** from the confirmation pop-up.
8. Download the credentials JSON file and store it securely on your local system.

{% callout type="info" %}
**Security Tip**: Never share your credentials JSON file. Store it securely to prevent unauthorized access.
{% /callout %}

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758288755574-Download%20Json.png" alt="Description"/%}

---

#### Step 4: Add Test Users

From the **Credentials** page:

1. Under **OAuth 2.0 Client IDs**, select your **Web client** check box, and then select **Web client**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758287204084-web%20client.png" alt="Description"/%}

2. In the left navigation, select **Audience**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762947149863-test%20users.png" alt="Description"/%}

3. In the **Test Users** section, click **+ Add users**.
4. Enter the Gmail address you want to authorize and select **Save**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758287815629-Add%20user.png" alt="Description"/%}

---

### 5. Configure Gmail Tool in AgenThink

#### Add Credentials via Global Variables

1. Open your Thinkflow in the **Agentic Playground**.
2. From the top toolbar, select **Global Variables**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762172632037-global%20variables.png" alt="Description"/%}

3. In the **Secrets & Environment Management** panel, select
**Quick Add** → **Google OAuth** and **Quick Add** → **OpenAI API Key**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762172747245-fields.png" alt="Description"/%}

4. Enter the following values in the respective fields:
   - Client ID
   - Client Secret
   - Redirect URL
   - OpenAI API Key

{% callout type="info" %}
**Info**: Check all fields for accuracy. Ensure there are no extra spaces or missing characters.
{% /callout %}

5. For each field, choose the **Scope**:
   - **User** - for credentials tied to your account only.
   - **Creator** - for credentials shared with users of your published Thinkflow.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762169178067-scope.png" alt="Description"/%}

6. Select **Encrypt & Submit** to save the credentials securely.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762173370532-Encrypt%20and%20submit.png" alt="Description"/%}

---

### Map Credentials in the Gmail Tool

1. Return to the canvas and select the **Gmail** component.
2. For the **Client ID**, **Client Secret**, and **Redirect URL** fields, select the **Global Variable** icon next to each field.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762169173245-client%20id1.png" alt="Description"/%}

3. Select the **OpenAI** component and choose the **Global Variable** icon beside the **API Key** field.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762173605233-API1.png" alt="Description"/%}

4. From the menu, choose the matching credentials you saved in **Global Variables**.
5. (Optional) Select **+ Add New** to create a new credential from the component panel.
6. Confirm mapping. A field displays in **green** when linked successfully.

{% callout type="info" %}
**Info**: Selecting the Global Variable icon again switches back to manual input. Avoid manual input for private values like API keys.
{% /callout %}

7. In the Gmail Tool, choose the required Gmail scopes, such as:

   - Send Mail
   - Read/Write Access
   - Get Profile

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762173848718-scopes.png" alt="Description"/%}

8. Select the operations you want from the dropdown.
9. Save the configuration or verify **Auto Save** is active.


{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762173934354-save.png" alt="Description"/%}

---

#### 6. Authenticate Gmail

1. In the Gmail Tool, click **Authenticate**.
2. A Google login pop-up appears. Sign in with your Gmail account.
3. Review and accept the requested permissions.
4. Click **Continue** → **Save**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758288184806-google%20verification.png" alt="Description"/%}

---

### 7. Verifying Gmail Tool in a Thinkflow

1. Connect the Gmail Tool output port to the input port of the **LLM component** (e.g., **OpenAI Tool**).
2. Connect the **OpenAI output port (messages)** to the input port of a **Chat component**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758288500068-flow.png" alt="Description"/%}

3. Click **Save** → **Auto Save** → **Deploy** → **Run**.
4. The **My Chats** window will display the Gmail operation result.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1758288627420-image-20250901-082128.png" alt="Description"/%}

---

