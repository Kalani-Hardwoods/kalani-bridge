# Kalani Bridge — Get started copy review

Start the walkthrough at [Get started](http://localhost:3000/get-started/overview). The shorter URL, `/get-started/`, returned a 404 during review.

The guide contains useful technical detail. It shifts between a tutorial, an architectural explanation, and an operations manual without always telling readers which task they're working on. Agree on the purpose and voice of each section before rewriting individual pages.

## 1. What the documentation should communicate

Write for someone who understands the business but may be unfamiliar with this AWS implementation. That includes a maintainer returning to the project six months from now.

The documentation should answer five questions in order.

1. **What is Kalani Bridge?** What business problem does it solve?
2. **How does it work?** What happens when a board is created or a product is deleted?
3. **How do I set it up?** What resources, permissions, and configuration do I need?
4. **How do I know it works?** How do I test it and migrate from WebhookRelay?
5. **How do I maintain it?** What happens when something breaks?

Every page should have a clear place within those five questions.

## 2. Walkthrough plan

Review one section at a time. The links below point to the current local pages.

| Session                         | Pages                                                                                                                                                                                                                                                                                                                                                                                              | Review objective                                                            |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 1. Introduction                 | [Overview](http://localhost:3000/get-started/overview)                                                                                                                                                                                                                                                                                                                                             | Establish the project purpose, audience, architecture, and reading order.   |
| 2. AWS foundation               | [Account](http://localhost:3000/get-started/aws/account), [Adding people](http://localhost:3000/get-started/aws/users), [Budget role](http://localhost:3000/get-started/aws/service-account)                                                                                                                                                                                                       | Clarify account ownership, access, permissions, and prerequisites.          |
| 3. Deployment                   | [What to build](http://localhost:3000/get-started/deploy), [IAM roles](http://localhost:3000/get-started/deploy/iam-roles), [Dead-letter queue](http://localhost:3000/get-started/deploy/dlq), [Lambda](http://localhost:3000/get-started/deploy/lambda), [EventBridge](http://localhost:3000/get-started/deploy/eventbridge), [API Gateway](http://localhost:3000/get-started/deploy/api-gateway) | Make the implementation sequence accurate, consistent, and actionable.      |
| 4. Operations                   | [Gotchas](http://localhost:3000/get-started/hardening), [Monitoring](http://localhost:3000/get-started/monitoring), [Budgets](http://localhost:3000/get-started/console/budgets)                                                                                                                                                                                                                   | Separate deployment verification, troubleshooting, and ongoing maintenance. |
| 5. Documentation infrastructure | [Hosting](http://localhost:3000/get-started/deploy/hosting), [Documentation](http://localhost:3000/get-started/documentation), [AI index](http://localhost:3000/llms.txt), [Full text](http://localhost:3000/llms-full.txt)                                                                                                                                                                        | Separate the documentation site's infrastructure from the bridge itself.    |

### Checklist for each page

- [ ] What is this page trying to communicate?
- [ ] What should the reader understand or accomplish?
- [ ] Is anything inaccurate, outdated, or ambiguous?
- [ ] What is repeated elsewhere?
- [ ] What can we remove, consolidate, or relocate?
- [ ] What should the revised copy say?
- [ ] Where should the reader go next?

## 3. Editorial guidelines

### Voice and tone

Aim for plain-spoken, professional, practical, and technically precise language. Keep the personality, but trim conversational flourishes that make technical documentation harder to scan.

| Current copy                                    | Suggested direction                                       |
| ----------------------------------------------- | --------------------------------------------------------- |
| The one read-only robot                         | Budget monitoring role                                    |
| The delete-path safety net                      | Dead-letter queue for deletion events                     |
| The public front door                           | API Gateway                                               |
| How you find out something broke                | Monitoring and alerts                                     |
| The traps in this design                        | Known issues and safeguards                               |
| People are covered. Now the one robot we allow. | Next, configure read-only access to AWS budget data.      |
| Get setup with AWS                              | Set up your AWS account                                   |
| Fundamental information about the AWS account.  | Confirm the AWS account and region used by Kalani Bridge. |

### Writing rules

- **Lead with purpose.** Explain why a resource exists before explaining how to configure it.
- **Use consistent terminology.** Choose one name for each component and use it throughout.
- **Use direct instructions.** Prefer “Create an IAM role” over “You'll want to go ahead and create a role.”
- **Distinguish existing configuration from instructions.** Make it clear what already exists, what needs to be created, and what is proposed.
- **Explain consequences.** A warning should explain what can go wrong and how to prevent it.
- **Avoid unsupported absolutes.** Check claims that use _only_, _always_, _never_, or _guaranteed_.
- **Keep summaries short.** Establish the purpose of each page in one or two sentences.
- **Preserve technical specificity.** Keep exact resource names, configuration values, and relevant examples where readers need them.

### Standard page structure

Use this structure for implementation pages. Reference pages can use a shorter structure.

| Section        | Purpose                                    |
| -------------- | ------------------------------------------ |
| Overview       | What this component does and why it exists |
| Prerequisites  | What must already be configured            |
| Configuration  | Resource names, settings, and permissions  |
| Implementation | Ordered instructions                       |
| Verification   | How to confirm it works                    |
| Common issues  | Relevant warnings and troubleshooting      |
| Next step      | Where to continue                          |

## 4. Recommended consolidations

### A. Give the Overview page a clear starting point

The overview gives the project one sentence, provides a single setup instruction, and then dedicates most of the page to `llms.txt` and AI endpoints. Move the AI documentation into its own reference page. Use the overview to explain the two inventory workflows and show readers where to begin.

### B. Align the deployment order

The sidebar lists the AWS components in the reverse of their intended build order. Align the sidebar, deployment overview, and Next buttons.

| Current sidebar   | Recommended order    |
| ----------------- | -------------------- |
| API Gateway       | 1. IAM roles         |
| EventBridge       | 2. Dead-letter queue |
| Lambda            | 3. Lambda            |
| Dead-letter queue | 4. EventBridge       |
| IAM roles         | 5. API Gateway       |

### C. Separate bridge infrastructure from documentation infrastructure

The budget reader role and documentation hosting serve the documentation application. Their current placement makes them appear to be prerequisites for deploying the bridge. Group them with documentation administration and explain when they are needed.

### D. Consolidate Gotchas

The Gotchas page contains valuable reasoning but repeats information from component pages.

- Keep immediate warnings alongside the relevant implementation step.
- Organize the central troubleshooting reference by symptom or component.
- Preserve architectural decisions that explain why the implementation works the way it does.

### E. Separate deployment verification from monitoring

The Monitoring page contains the cutover procedure, alerts, spending, and budget information. Split these into three topics.

- **Testing and cutover** belongs in the main deployment journey.
- **Monitoring and alerts** covers ongoing health and incident response.
- **Costs and budgets** covers spending, thresholds, and budget changes.

## 5. Proposed navigation

```text
Get started
  Overview
  How it works

AWS foundation
  Account and region
  Users and permissions

Deploy the bridge
  Deployment overview
  1. IAM roles
  2. Dead-letter queue
  3. Lambda
  4. EventBridge
  5. API Gateway
  6. Testing and cutover

Operations
  Monitoring and alerts
  Costs and budgets
  Troubleshooting

Documentation
  Hosting
  Budget monitoring role
  Managing sensitive values
  AI and Markdown access
```

## 6. Example rewrite for the Overview page

---

### Get started

Kalani Bridge keeps Kalani's hardwood inventory in sync between AppSheet and Shopify. It uses AWS to process webhook events and update inventory records automatically.

The bridge replaces the existing WebhookRelay integration while preserving the current inventory workflow.

#### How it works

The bridge handles two inventory events.

**Board creation**

When Transloadit finishes processing a board's photos, the bridge updates the corresponding AppSheet record with the image URLs. The existing AppSheet automation then publishes the product to Shopify.

**Product deletion**

When a product is deleted from Shopify, the bridge removes the corresponding inventory record from AppSheet and its related records.

#### Setup

Follow these guides to configure and deploy the bridge.

1. Confirm your AWS account and region.
2. Configure users and permissions.
3. Deploy the AWS components.
4. Test both inventory workflows.
5. Switch over from WebhookRelay and monitor the results.

**[Start with your AWS account →](http://localhost:3000/get-started/aws/account)**

---

## 7. Issues already identified

| Priority | Finding                                                                                             |
| -------- | --------------------------------------------------------------------------------------------------- |
| High     | `/get-started/` returns a 404. The working entry point is `/get-started/overview`.                  |
| High     | The sidebar deployment order contradicts the installation instructions.                             |
| High     | The navigation description references three IAM roles, while the deployment guide specifies four.   |
| High     | The deployment journey ends at documentation hosting without leading readers through cutover.       |
| Medium   | The overview focuses heavily on AI documentation access.                                            |
| Medium   | Budget monitoring is described as live, while the monitoring page identifies sample figures.        |
| Medium   | The budget reader is called a robot, service account, budget monitor role, and automation identity. |
| Low      | Several headings, introductions, and transitions could be shortened.                                |

## Review workflow

Start with the Overview, agree on the voice and level of detail, and use that page as the editorial standard for the rest of the guide.

For each subsequent page, review the existing copy, discuss its purpose, identify consolidations, and settle on replacement copy before implementing it.

This is an editorial review and plan. The proposed navigation and example copy have not been applied to the site. The underlying AWS configuration has not been independently audited.
