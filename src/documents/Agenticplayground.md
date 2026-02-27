---
title: "Agentic Playground"
description: "This guide provides detailed instructions on using the Playground and configuring flow components."
author: "Haribabu"
date: "2025-10-08"
category: "User - guide"
tags: ["User - guide"]
---

# Agentic Playground 

---

### Introduction

The AgenThink AI platform features a no-code visual development environment called the **Agentic Playground**. Use the Playground to design, build, and run intelligent Thinkflows powered by large language models (LLMs).

This guide provides detailed instructions on using the Playground and configuring flow components.

---

### Getting Started

#### Prerequisites

- A registered AgenThink AI account.

- Creator access enabled.

- Prepared models, datasets, and agents.

- **Valid API Key** for agents (mandatory).

- API Key for external models (required only for providers such as OpenAI).

{% callout type="warning" %}
**Important**: Agents require a valid API key to run.
{% /callout %}

---

#### Accessing the Agentic Playground

1. Sign in at [**AgenThink.ai**](https://agenthink.ai/).
2. Select your profile icon, then select **Become a Creator**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918338500-profile.png" alt="" /%}

3. On the top navigation bar, select **Agentic Playground**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918337800-New%20thinkflow.png" alt="" /%}

4. On the Playground screen, select **New Thinkflow**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918332542-begin.png" alt="" /%}

---

### 3. Creating and Managing Thinkflows

#### Create a Thinkflow

1. Select **New Thinkflow**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918337800-New%20thinkflow.png" alt="" /%}

2. In the **Create Thinkflow** dialog:

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918333916-create%20thinkflow1.png" alt="" /%}

- Enter a **Title** (e.g., Test Results).
- Enter a **Description**.

3. Select **Save**. A blank canvas opens.

#### Managing Thinkflows

- To close a flow, select **Close** (next to Auto Save). The platform returns to the Playground home page.
- From the home page, you can **Rename**, **Edit**, **Publish**, or **Delete** a Thinkflow.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918334996-edit%20flow.png" alt="" /%}

---

### 4. Playground Interface Overview

#### Top Navigation Bar

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918339081-tool%20bar.png" alt="" /%}

- **Thinkflow Name** – Appears on the left. To rename the Thinkflow, select the Edit (pencil) icon.

- **Close** – Exit the current Thinkflow.
- **Auto Save**  – Save changes automatically when enabled (default: off).
- **Save** – Manually saves the current Thinkflow.
- **Logs** – Displays detailed execution logs.
- **Deploy** – Deploys the Thinkflow before execution.
- **Run** – Executes the Thinkflow (enabled after deployment).

#### Canvas

- The **canvas** is the workspace for arranging and visualizing Thinkflows.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918333487-canvas.png" alt="" /%}

#### Bottom Action Bar

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918332998-bottom%20toolbar.png" alt="" /%}

- **Grab and Fit to Zoom** – Move and resize the canvas view.

- **Import and Export** – Upload or download Thinkflows.

- **Playground Logs** – View detailed execution logs.

- **+ Add new component** (blue button) – Add tools, agents, data, models, inputs, outputs.

   - Includes a **Search bar** to find components quickly.

   - Drag components from the component menu onto the canvas.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918330315-Add%20components.png" alt="" /%}

{% callout type="info" %}
**Note**: The **+ Add new component** menu uses the label **Data** to represent **datasets**.
{% /callout %}



#### How to Use the Playground Interface

1. **Start a project** – Select **+ Add new component**.

2. **Build your flow** – Drag and connect components on the canvas.

3. **Save your work** – Use **Save** or enable **Auto Save**.  

4. **Deploy and Run** – Select **Deploy**, then select **Run**.

5. **Use logs and docs** – Monitor executions and access help resources.

---

### 5. Configuring Flow Components

Thinkflows in the Playground consist of modular components. Configure each component individually.

#### 5.1 Inputs

**Purpose**: Import external data into the Thinkflow.

**To configure**:

1. From the **+ Add new component** menu, drag and drop the **Input** component onto the canvas.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918335527-input.png" alt="" /%}

2. Select one of the following input types:

- **Dynamics 365** – Connect to **Microsoft Dynamics 365** to retrieve external data.
- **File URL** – Enter a direct file URL to import data.
- **Excel File** – Upload an Excel file that contains data.

3. To upload a file, select **Choose File** or drag the file to the upload area.
4. Confirm that the data appears correctly in the workspace.
5. Select **Save** to finalize your configuration.

---

### 5.2 Agents

**Purpose**: Process inputs and apply logic or intelligence to generate outputs. 

**To configure**:

1. Drag the **Agent** component onto the canvas.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918331031-Agent.png" alt="" /%}

2. In the **Advanced** tab, enter the **API key** to authenticate and enable the agent.

{% callout type="info" %}
**Note**: **Agents** cannot run without a valid **API** key.
{% /callout %}

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918332153-API%20key.png" alt="" /%}

3. **Connect Components**: 

- Draw a line from the **Input’s** output port to the **Agent’s** input port.

4. **Add an Output**:

- Drag the **Chat** component onto the canvas.
- Draw a line from the **Agent’s** output port to the **Chat’s** input port.

5. **Save and Deploy**

- Turn on **Auto Save** to save changes automatically (default: off), or select **Save** manually.

- Select **Deploy** to activate the flow.

- Select **Run** to execute it.

- View results in the **My Chats Panel**.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918337167-my%20chat%20panel.png" alt="" /%}

--- 

### 5.3 Models

**Purpose**: Perform data processing using LLMs (e.g., OpenAI models).

**To configure**:

1. Drag a **Model** component onto the canvas.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918336354-model.png" alt="" /%}

2. Select a prebuilt or custom model (e.g., GPT-3.5 Turbo).
3. Enter the required API key and parameters.

{% callout type="info" %}
**Note**: API Key is required only for external models such as OpenAI.
{% /callout %}

4. Connect the model component to the desired input or agent.

---

### 5.4 Datasets

**Purpose**: Provide static or real-time data to Thinkflows.

**To configure**:

1. Drag the **Data** component onto the canvas.

{% figure src="https://cookbookdev.blob.core.windows.net/cookbook/1759918334445-data.png" alt="" /%}

{% callout type="info" %}
**Note**: The **+ Add new component** menu uses the label **Data** to represent **datasets**.
{% /callout %}

2. Enter the **API URL** in the URL field.
3. Select the appropriate **HTTP method** from the dropdown (GET, POST, PUT, DELETE).
4. Connect the data component to the desired input or agent.

---

### 5.5 Outputs

**Purpose**: Display results from the Thinkflow. 

**To configure**:

1. Drag the **Chat** component onto the canvas.

2. Connect it to the last component in the sequence (e.g., Agent or Model).

---

### 6. Connecting Components

To build a Thinkflow:

1. Select the **output port** of a component.

2. Drag the line to the **input port** of the next component.

3. Arrange them logically:

  `Input` → `Model` or `Agent` → `Chat`

{% callout type="info" %}
**Note**: All components must be connected before executing the flow.
{% /callout %}

---

### 7. Executing the Thinkflow

1. Click **Run** in the toolbar.

2. The platform processes your Thinkflow.

3. The results appear in the **My Chats Panel**.

4. Type prompts to continue interacting with the agent.

---

### 8. Validating and Testing Thinkflows

1. Use sample input to validate component behavior.

2. Verify the flow logic in the **My Chats Panel**.

3. Confirm expected outputs before publishing your Thinkflow.

---

