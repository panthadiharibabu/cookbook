---
title: "Global Variables"
description: "The Global Variables feature in the Agentic Playground lets you securely manage and reuse credentials across all components in a Thinkflow."
author: "Haribabu"
date: "2025-10-22"
category: "User - guide"
tags: ["User - guide"]
---

# Global Variables


### Introduction

The **Global Variables** feature in the **Agentic Playground** lets you securely manage and reuse credentials across all components in a **Thinkflow**.

This centralized credential system eliminates the need repeatedly enter sensitive information, such as API keys or OAuth credentials for each component.

All credentials are automatically encrypted to ensure data security and simplify credential management.

---

### Purpose

Global Variables provide a single location to store credentials and environment settings used by multiple components within a Thinkflow.

This feature simplifies integration with external services such as **Google OAuth**, **OpenAI API**, and **database**.

**Key Benefits**

- Securely encrypt and store credentials.
- Reuse credentials across multiple components.
- Reduce setup time through centralized management.
- Prevent exposure of sensitive data during execution.
---

### Prerequisites

Before you start:

- Ensure you have an active **AgenThink** account.
- Verify that you have **Creator** access to the Agentic Playground.

{% callout type="info" %}
**Note**: Users with the **User role** can run flows from the Home page.
{% /callout %}

- Obtain the required credentials, such as a **Google OAuth Client ID and Secret** or **OpenAI API Key**.
- Ensure that the required APIs are enabled in their respective developer consoles (for example, **Google Cloud Console, OpenAI Dashboard**, etc.).
---

### Access the Global Variables Panel

1. Sign in to your **AgenThink** account.

2. From the dashboard, open **Agentic Playground**.

3. In the top toolbar of the canvas, select **Global Variables**.
4. The **Secrets & Environment Management** panel appears on the right side of the screen.
---

### Secrets & Environment Management Panel Overview

Use this panel to add, edit, and manage credentials required for Thinkflow execution.

**Available Options**

- **Add Credential Fields** – Add new credential fields manually.
- **Search Bar** – Search by field name, node, or credential type.
{% callout type="info" %}
**Note**: The search shows only credentials available in **Playground components**. Items outside the **Playground** are hidden.
{% /callout %}
- **Quick Add Common Credentials** – Add standard credentials templates such as:

   - **OpenAI API Key**
   - **Google OAuth**
   - **Database**

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1761135825594-global.png" alt="" caption="" /%}

---

### Add Common Credentials

When you select a credential type, predefined fields appear.

**Example: Google OAuths**

| Field           | Description                                      | Scope         |
|----------------|--------------------------------------------------|---------------|
| Client ID *     | OAuth2 Client ID from Google Cloud Console       | User / Creator |
| Client Secret * | OAuth2 Client Secret linked to your project      | User / Creator |
| Redirect URL * | OAuth2 Redirect URL for authentication           | User / Creator |

{% callout type="warning" %}
**Important**: The **Client ID** and **Client Secret** fields apply to all OAuth-based nodes (for example, Gmail, YouTube, and similar services). 
{% /callout %}

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762169176979-Playground-AgenThink-10-17-2025_01_38_PM.png" alt="" caption="" /%}

**Example: OpenAI** 

| Field           | Description                                      | Scope         |
|----------------|--------------------------------------------------|---------------|
| API Key *    | OpenAI API key from your OpenAI dashboard.  | User / Creator |

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762169176749-Openai.png" alt="" caption="" /%}

{% callout type="info" %}
**Note**: Fields marked with an asterisk (*) are required.
{% /callout %}

---
 

### Credential Scopes: User and Creator

Scopes determine who can access stored credentials.

| Scope           | Description                                      |
|----------------|--------------------------------------------------|
| **User**    | Credentials are private to your account. Only you can view or use them in your Thinkflows.    | 
| **Creator** | When you publish a flow, your credentials also publish with it. If another user runs the Thinkflow, it executes using your credentials.  | 


{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762169178067-scope.png" alt="" caption="" /%}


---

### Encrypt and Submit Credentials

1. Verify that all required fields are complete.

2. Select **Show Plain Text** to review credentials (optional).

3. Select the **Thinkflow Specific Key** checkbox for each field.

{% callout type="info" %}
**Note**: If enabled, these credentials apply only to the current **Thinkflow**. They will not be available in any other Thinkflow you create.
{% /callout %}

4. Ensure field values are correct and free of extra spaces to prevent errors.

5. Click **Encrypt and Submit** to store credentials securely.

{% callout type="success" %}
**Success**: A notification appears in the top-right corner confirming “**Credentials saved successfully**.”
{% /callout %}

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762169174111-Encrypt%20and%20submit.png" alt="" caption="" /%}

--- 

### Map Global Variables to Components

After you save credentials, link them to the corresponding components in your Thinkflow.

**To Map Credentials**

1. On the canvas, select a component (for example, Gmail or OpenAI).

2. In the component settings panel:

3. For **Client ID**, select the **Global Variable** icon beside the field.

- From the dropdown, choose the **Client ID** saved in Global Variables.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762169173245-client%20id1.png" alt="" caption="" /%}


4. For **Client Secret**, select the **Global Variable** icon beside the field.

- From the dropdown, choose the **Client Secret** saved in Global Variables.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1761135824228-client%20secret.png" alt="" caption="" /%}


5. For **Redirect URL**, select the **Global Variable** icon beside the field.

- From the dropdown, choose the **Redirect URL** saved in Global Variables.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1761135827578-redirect%20url1.png" alt="" caption="" /%}

6. For **OpenAI component**, select the saved **API Key** from the dropdown.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1761135823280-API.png" alt="" caption="" /%}

{% callout type="info" %}
**Note**: The field text turns green to indicate that the Global Variables are successfully mapped. If you click the Global Variable icon again after selecting a variable, it reverts to a normal input field, this is **not recommended** for secret information. For fields such as passwords or API keys, always use Global Variables.
{% /callout %}

---

### Add Global Variables from Individual Components

1. You can also add global credentials directly from individual components instead of opening the Global Variables panel.

2. Each component (for example, Gmail, YouTube, or OpenAI) has a **+ Add New** option beside credential fields such as *Client ID**, **Client Secret**, **Redirect URL**, or **API Key**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762428205803-add%20new.png" alt="" caption="" /%}

3. When you select **+ Add new**, a pop-up appears where you can enter and save credentials for that specific component.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1762428282752-save.png" alt="" caption="" /%}

{% callout type="info" %}
**Recommendation**:
To maintain consistency and reduce repeated mapping, add all required credentials (Client ID, Client Secret, Redirect URL, and API Key) in the **Global Variables panel**.
This centralized method ensures security, reusability, and avoids repetitive mapping across multiple components.
{% /callout %}

Use **+ Add New** only if a component requires credentials that differ from your global ones.

---

### Save, Authenticate, and Deploy

1. After you map all credentials, click **Save** or ensure **Auto Save** is enabled.

2. For Google OAuth:

   - Click **Authenticate with Google** and complete the sign-in process.

3. After authentication, click **Deploy**.

4. Once deployment is successful, click **Run** to execute the Thinkflow.

After successful execution, the **My Chat** window opens automatically.

---

### Security and Best Practices

Follow these practices to maintain secure and reliable credential management:

- Use trusted APIs and verified credentials.
- Do not share or export credentials.
- Use descriptive variable names in the **Label** field (for example, **Google Client ID**`, **OpenAI API Key**).
- Review and update credentials periodically.

---

### Troubleshooting and Notes

| Issue                     | Possible Cause                                 | Solution                                               |
|--------------------------|-------------------------------------------------|--------------------------------------------------------|
| **Missing required fields** | One or more mandatory fields are empty.        | Fill all mandatory fields and resubmit.               |
| **Invalid redirect URL**     | Redirect URL mismatch in Google Cloud Console. | Update the redirect URL in the Google Cloud Console.  |
| **Credential not available** | Credential not saved or encrypted.              | Recheck Global Variables and reselect the credential. |
| **Encryption error**         | Network or session timeout                     | Refresh, sign in again, and resubmit.                 |
| **Unsupported credential type** | Unsupported type selected                   | Use **Quick Add** for supported credentials.              |

**Notes**

- All credentials are encrypted automatically before saving.
- If authentication fails, verify the external **API** or **OAuth** configuration.
---

