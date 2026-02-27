---
title: "Agents Upload Guide"
description: "This guide explains how to upload Agent weight files, source code files, and CSV configuration files to the AgenThink AI platform."
author: "Haribabu"
date: "2025-10-13"
category: "Guides"
tags: ["Guides", "Upload guides"]
---

# Agents - Upload Guide

This guide explains how to upload Agent weight files, source code files, and CSV configuration files to the AgenThink AI platform.

---

### 1. Weight Files

**Purpose**

Understand which agent weight file formats are supported and how to upload them successfully.
---

#### Prepare and Upload Steps

**1. Prepare Your Files**

- Place your model’s weight files in a single folder for easy access.
- Verify that each file uses a supported format based on your framework.

**2. Check Supported Formats**

Refer to the table below to ensure compatibility:

| **Framework**               | **Supported Extensions**                                         |
|---------------------|-----------------------------------------------------|
| **TensorFlow**     | `.h5`, `.ckpt`, `.pb`.                             |
| **PyTorch**    | `.pt`, `.pth`.                            |
| **Scikit-learn**          | `.pkl`, `.joblib`, `.model`.            |
| **Transformers**        | `.bin`, `.h5`, `.msgpack`, `.json`.                  |

**3. Upload Your Files**

- Drag and drop your weight files into the upload area.
- Wait for the file status to display as **“successfully uploaded”**.

---

#### Do's and Don'ts

**Do's**

- Use the file format that matches your selected model framework.
- Keep all weight files together in one folder.
- Confirm filenames and extensions before upload.

**Don'ts**

- Don’t upload unsupported file types; this will cause an error.
- Avoid renaming files with incorrect extensions.
---

#### Tips / Notes

- If you’re unsure which format to use, refer to your framework’s documentation or contact your developer.
- For Transformer models, the `.bin` and `.json` file formats are commonly used for Hugging Face models.
- Ensure a stable internet connection during upload to prevent interruptions.

---

### 2. Source Code Files

**Purpose**

Identify required and recommended source code files for agent upload. These files define agent behavior and ensure proper execution after deployment.

---

#### Prepare and Upload Steps

**1. Prepare Your Files**

- Place all required and recommended files in a single folder.
- Ensure filenames and extensions match the expected formats exactly.

**2. Required Files**

 These files define the agent’s metadata and input/output structure:

| **Filename**              | **Purpose**                                         |
|---------------------|-----------------------------------------------------|
| **`input.json`**     | Defines input schema.                           |
| **`Output.json`**    | Defines output schema.                          |
| **`metadata.json`** (optional) | Describes model name, version, etc.         |

**3. Recommended Files (Optional but Helpful)**

 Include these based on your agent’s architecture and runtime needs:

| **Filename**              | **Purpose**                                         |
|---------------------|-----------------------------------------------------|
| **`app.py`**        | Entry point for agent execution|
| **`trained.py`**    | Contains training logic     |
| **`inference.py`**   | Handles prediction logic    |
| **`requirements.txt`**   | List dependencies    |
| **`license.md`**   | Licensing information   |
| **`contributor.md`**   | Contributor details   |


#### 4. Upload Your Files

- Go to the **Upload Files** section on the dashboard.
- Drag and drop your source folder into the upload area.
- Verify that all files appear in the preview list.
- Click **Upload** to complete the process.

---

#### Do's and Don'ts

**Do's**

-  Use lowercase filenames and standard extensions (`.json`, `.py`, `.md`, etc.).
- Include a `requirements.txt` file for dependency clarity.

**Don'ts**

- Do **not** rename required files (e.g., `input_data.json` instead of `input.json`).
- Do **not** mix unrelated files or folders that are not part of the agent.
---

#### Tips / Notes

- Use version control (like Git) to keep track of changes to your source code files.
- If you are using custom libraries, ensure that you list them in `requirements.txt`.
- Include a `README.md` file for internal documentation, although it’s optional.
---

### 3. CSV File

**Purpose**

Define and upload multiple API endpoints using a CSV file. This enables your agent to interact with external APIs.

---

#### CSV Setup and Upload Steps

1. **Download the Sample CSV File**

- Click the **CSV download icon** in the interface.
- Open the file in Excel or any spreadsheet editor

2. **Define API Endpoints**

Each row in the CSV file defines one API endpoint. Fill in the following fields:

  - **Display Name**: A user-friendly label for the endpoint.
  - **Method**: One of four supported HTTP methods - `GET`, `POST`, `PUT`, or `DELETE`.
  - **URL Template**: The full API URL the agent will use (e.g., `https://api.example.com/predict..`).

**3. Supported HTTP Methods (Mandatory)**

| **Method**              | **Purpose**                                         |
|---------------------|-----------------------------------------------------|
| **GET**        | Retrieve data from an external API.|
| **POST**    | Send data to an API (e.g., input or trigger data).  |
| **PUT**   | Update existing data or resources.    |
| **DELETE**   | Remove data or resources from the API.    |

**4. Upload Instructions**

  - Add all required rows to the sample CSV file.
  - Save the file as `.csv` (do not save as `.xlsx`).
  - Return to the dashboard and click **Upload CSV File** to import your configurations.

{% callout type="info" %}
**Important**: You must select one of these methods for each row in the Method column. Other methods are not supported.
{% /callout %}

---

#### Do's and Don'ts

**Do's**

- Use the sample CSV file as a template to avoid formatting errors.
- Use clear, descriptive display names for each endpoint.
- Ensure every endpoint includes a valid method and URL.

**Don'ts**

- Do not rename or edit the header names in the CSV file.
- Do not use unsupported HTTP methods (only GET, POST, PUT, DELETE).
- Please save the file in `.csv` format, not `.xlsx`.
---

#### Tips / Notes:

- Use the **radio button** in the interface to mark one endpoint as the **primary endpoint**.
- Double-check your URLs for typos or incorrect formats before upload. 
---


