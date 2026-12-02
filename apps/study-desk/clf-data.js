const clfChapters = [
  {
    "title": "The Cloud",
    "sections": [
      [
        "2",
        "Cloud computing and virtualization",
        "A virtual machine shares physical hardware while retaining its own operating system. Compare running a Windows VM at home with renting one. Identify who maintains the hardware, how capacity is provisioned and what usage is metered."
      ],
      [
        "5",
        "Platform models",
        "Order IaaS, PaaS and SaaS by the amount the customer operates. Place an EC2 guest OS, a managed application runtime and a finished email service on that spectrum. With serverless, the provider manages server capacity."
      ],
      [
        "6",
        "Scalability and elasticity",
        "Scaling changes capacity. Elasticity follows demand in both directions. Sketch the number of workers before, during and after a ticket sale."
      ]
    ],
    "cards": [
      [
        "High availability",
        "A patient portal must stay reachable if one host fails.",
        "Redundant healthy components can continue serving requests during a failure."
      ],
      [
        "Horizontal scaling",
        "A busy help desk adds three identical web servers.",
        "Scaling out increases the number of workers sharing the load."
      ],
      [
        "Vertical scaling",
        "A single database needs a machine with more RAM.",
        "Scaling up increases the capacity of an individual machine."
      ],
      [
        "Elasticity",
        "A ticket site grows for a concert sale and shrinks afterward.",
        "Elastic capacity tracks changing demand in both directions."
      ],
      [
        "Metered usage",
        "A team pays for the compute time its test environment consumes.",
        "A usage meter ties charges to measured consumption."
      ],
      [
        "Virtualization",
        "Several isolated guest operating systems share a physical host.",
        "A hypervisor divides underlying resources among virtual machines."
      ],
      [
        "IaaS",
        "An engineer wants to choose and patch a guest OS on rented compute.",
        "Infrastructure as a service exposes infrastructure while the customer runs the OS."
      ],
      [
        "PaaS",
        "Developers upload application code and delegate the runtime platform.",
        "Platform as a service manages more of the application stack."
      ],
      [
        "SaaS",
        "Staff use a finished web application through a subscription.",
        "Software as a service delivers a usable application to the end user."
      ],
      [
        "Serverless compute",
        "A function runs when an image arrives, without the team provisioning servers.",
        "The provider handles server capacity and runtime infrastructure."
      ],
      [
        "Capital expenditure",
        "A company buys racks before it knows next year's demand.",
        "An upfront equipment purchase commits capital ahead of consumption."
      ],
      [
        "Variable expense",
        "A short-lived project pays for resources as it consumes them.",
        "Consumption-based spending varies with usage."
      ],
      [
        "Economies of scale",
        "A provider spreads infrastructure purchasing costs across many customers.",
        "Aggregate demand makes large-scale purchasing more economical."
      ],
      [
        "Agility",
        "A developer can provision and discard a test environment this afternoon.",
        "Short provisioning cycles let teams experiment quickly."
      ],
      [
        "Physical security",
        "A provider controls access to its datacenter racks.",
        "Facility controls protect the underlying infrastructure."
      ]
    ],
    "final": [
      [
        "A site adds workers for a rush but keeps all of them after traffic drops. Which property would remove the surplus?",
        "Elasticity"
      ],
      [
        "Your team must install a custom kernel in a guest VM. Which delivery model gives that control?",
        "IaaS"
      ],
      [
        "One host stops responding. Its peer continues handling bookings. Which design goal was met?",
        "High availability"
      ],
      [
        "A vendor handles upgrades for the finished payroll app employees sign into. Which model is this?",
        "SaaS"
      ],
      [
        "A single worker receives more CPU cores while the worker count stays fixed. What happened?",
        "Vertical scaling"
      ]
    ]
  },
  {
    "title": "Understanding Your AWS Account",
    "sections": [
      [
        "14",
        "Free Tier",
        "Look up the terms for the account creation date, the service and the Region. Track usage against allowances and credits. A spending notification can arrive after usage occurs."
      ],
      [
        "18",
        "Product pricing",
        "Build a paper estimate for a web server. List compute hours, disk capacity, requests and outbound data. Use service pricing documentation for unit rates and Pricing Calculator to model the total."
      ],
      [
        "21",
        "Service limits",
        "A resource quota can block a launch even with budget available. Identify the affected account, Region and quota, then check whether an increase is available."
      ],
      [
        "21",
        "Billing and cost management",
        "Use the billing dashboard for current charges, Budgets for threshold alerts, Cost Explorer for trends and Organizations for several accounts. Explain which question each answers."
      ]
    ],
    "cards": [
      [
        "AWS Free Tier",
        "Before experimenting, you need to check which introductory offers apply to your account.",
        "Eligibility, limits and duration depend on the offer and account."
      ],
      [
        "Usage tracking",
        "A learner checks how much of an allowance has already been consumed.",
        "Measured usage helps detect when an offer is approaching its limit."
      ],
      [
        "AWS Pricing Calculator",
        "A team needs a monthly estimate before deploying a design.",
        "Model expected usage and configuration before incurring costs."
      ],
      [
        "Service pricing page",
        "You need the published charging dimensions for a particular storage class.",
        "Service-specific pricing explains units such as requests or stored GB-months."
      ],
      [
        "AWS Budgets",
        "A finance lead wants notification when predicted spending crosses a threshold.",
        "Budgets compare actual or forecast values with a target."
      ],
      [
        "Cost Explorer",
        "A manager wants to break last month's charges down by service.",
        "Cost Explorer filters and groups historical cost and usage."
      ],
      [
        "Billing dashboard",
        "The account owner needs an overview of current charges.",
        "The billing console summarizes the account's spending."
      ],
      [
        "Service Quotas",
        "An EC2 deployment hits a regional resource ceiling with funds still available.",
        "Quotas constrain resource usage independently of the budget."
      ],
      [
        "Quota increase request",
        "A planned deployment needs more of an adjustable resource than currently allowed.",
        "Request an increase ahead of deployment and allow time for approval."
      ],
      [
        "AWS Organizations",
        "Several AWS accounts need central governance and consolidated billing.",
        "Organizations groups accounts and applies organization-wide controls."
      ],
      [
        "Consolidated billing",
        "Finance wants one bill aggregating linked accounts.",
        "The management account is responsible for consolidated charges."
      ],
      [
        "Cost allocation tags",
        "Engineering needs a project identifier for attributing shared account costs.",
        "Activate relevant tags for cost reporting and apply them consistently."
      ],
      [
        "Data transfer",
        "A model counts compute and storage but omits bytes leaving a Region.",
        "Traffic direction and destination can affect networking charges."
      ],
      [
        "On-Demand pricing",
        "A short experiment needs compute without a usage commitment.",
        "On-Demand pricing suits uncertain duration and usage."
      ],
      [
        "Savings Plans",
        "A team commits to a consistent hourly spend for eligible compute.",
        "A spend commitment can lower the rate for eligible usage."
      ]
    ],
    "final": [
      [
        "Which tool models a proposed environment before a single resource exists?",
        "AWS Pricing Calculator"
      ],
      [
        "A cost alert arrived and the workload is still running. Which service issued the threshold notification?",
        "AWS Budgets"
      ],
      [
        "Which feature combines member-account charges while preserving separate accounts?",
        "Consolidated billing"
      ],
      [
        "Which tool explains why storage spend rose last quarter by grouping actual charges?",
        "Cost Explorer"
      ],
      [
        "A launch fails because an account reached its vCPU allowance. Where should the engineer check first?",
        "Service Quotas"
      ]
    ]
  },
  {
    "title": "Getting Support on AWS",
    "sections": [
      [
        "30",
        "Support plans and professional services",
        "Compare the guide’s Basic, Developer, Business and Enterprise examples by case access, response targets and advisory support. Check the live plan comparison before making a purchasing decision. Professional Services provides project engagements."
      ],
      [
        "34",
        "Documentation and online help",
        "Use a service guide for a supported procedure and re:Post for community troubleshooting. Practice finding the official CLI reference for copying an S3 object."
      ],
      [
        "37",
        "Trusted Advisor",
        "Sort recommendations into cost, security, performance, fault tolerance, operational excellence and service limits. Explain why a flagged idle resource still needs a human review."
      ]
    ],
    "cards": [
      [
        "Basic Support",
        "An account needs billing help and self-service resources without a paid support plan.",
        "Basic includes account and billing assistance."
      ],
      [
        "AWS Support plan comparison",
        "A buyer needs currently available tiers, prices and response targets.",
        "Use the live plan table because the book describes an earlier plan lineup."
      ],
      [
        "Technical support case",
        "A customer needs an AWS support engineer to investigate a service issue.",
        "Case access and response targets depend on the support plan and severity."
      ],
      [
        "Billing support case",
        "An administrator wants help understanding an unexpected invoice.",
        "Account and billing assistance handles invoice questions."
      ],
      [
        "Case severity",
        "A production outage has greater business impact than a general guidance request.",
        "Severity communicates operational impact for triage."
      ],
      [
        "Response target",
        "A support contract describes when a critical case should receive initial contact.",
        "Initial response is the first reply rather than a guaranteed repair time."
      ],
      [
        "Technical account manager",
        "An enterprise wants ongoing, account-specific operational guidance from a named adviser.",
        "A TAM helps coordinate proactive planning and support."
      ],
      [
        "AWS Professional Services",
        "A company seeks hands-on guidance for a major migration program.",
        "Professional Services engagements provide project-oriented expertise."
      ],
      [
        "AWS documentation",
        "An engineer needs the supported syntax for an AWS CLI command.",
        "Reference guides describe documented parameters and behavior."
      ],
      [
        "AWS re:Post",
        "A learner wants a searchable community discussion of a design question.",
        "The community knowledge service supports questions and shared answers."
      ],
      [
        "AWS Trusted Advisor",
        "An owner wants recommendations about idle capacity and security configuration.",
        "Trusted Advisor checks resources against recommended practices."
      ],
      [
        "Cost optimization check",
        "A review identifies lightly used resources that might be downsized.",
        "A cost check surfaces opportunities to reduce waste."
      ],
      [
        "Fault tolerance check",
        "A review flags a missing redundancy measure.",
        "Fault tolerance guidance highlights exposure to component failures."
      ],
      [
        "Service limits check",
        "A team wants advance notice that a resource count approaches a ceiling.",
        "Limit checks help identify quota pressure."
      ],
      [
        "AWS Health",
        "An operator wants details of a maintenance event affecting their resources.",
        "Account-specific health events connect AWS service events with impacted resources."
      ]
    ],
    "final": [
      [
        "A runbook author needs official option names for an API operation. Which source fits?",
        "AWS documentation"
      ],
      [
        "Leadership wants an AWS team to help execute a transformation project. Which offering fits?",
        "AWS Professional Services"
      ],
      [
        "Which tool would you consult for a set of account best-practice recommendations?",
        "AWS Trusted Advisor"
      ],
      [
        "What should determine the urgency selected when opening a production support ticket?",
        "Case severity"
      ],
      [
        "Where should a buyer verify whether the book's Developer or Business tier is still offered?",
        "AWS Support plan comparison"
      ]
    ]
  },
  {
    "title": "Understanding the AWS Environment",
    "sections": [
      [
        "46",
        "Regions and endpoints",
        "Choose a Region using residency, latency, service availability and cost. Regional API endpoints address services in a Region. IAM has global scope."
      ],
      [
        "50",
        "Availability Zones",
        "An AZ is an isolated location inside a Region. Place two web servers in separate zones and trace how traffic reaches the survivor. Use AZ IDs when comparing locations across accounts."
      ],
      [
        "53",
        "Edge locations and regional caches",
        "Trace a CloudFront request from a viewer to an edge cache and back toward the origin on a miss. A regional edge cache can reduce repeated trips to the origin."
      ],
      [
        "55",
        "Extending the cloud",
        "Outposts brings managed hardware to customer premises. Local Zones place capacity near metro users. Wavelength extends selected services toward telecom users. Match each to a latency or placement requirement."
      ],
      [
        "56",
        "Shared responsibility and health",
        "Compare patching the guest OS on EC2 with running a managed database. Consult AWS Health for account events and the Acceptable Use Policy for permitted use. Data classification and access decisions remain customer tasks."
      ]
    ],
    "cards": [
      [
        "Region",
        "A company selects a geographic area to satisfy data residency requirements.",
        "A Region is a geographic infrastructure boundary."
      ],
      [
        "Availability Zone",
        "A team separates instances across independent locations within one Region.",
        "AZs provide isolated failure domains connected by low-latency links."
      ],
      [
        "Regional resource",
        "An EC2 instance appears only after selecting its launch Region.",
        "Regional resources are managed in the Region where they live."
      ],
      [
        "Global service",
        "An IAM role remains visible when an operator changes the selected Region.",
        "IAM is a global service."
      ],
      [
        "Service endpoint",
        "A client needs the address used to call a service API in a chosen Region.",
        "An endpoint is the network address for service requests."
      ],
      [
        "AZ ID",
        "Two accounts need a consistent identifier for the same physical zone.",
        "AZ IDs identify the same zone across accounts."
      ],
      [
        "Edge location",
        "A CDN serves an object close to its viewers.",
        "Edge sites bring content delivery closer to users."
      ],
      [
        "Regional edge cache",
        "Several edge sites miss an object but an intermediate cache still holds it.",
        "A regional cache can avoid an extra trip to the origin."
      ],
      [
        "AWS Outposts",
        "A workload must run AWS-managed infrastructure inside a company facility.",
        "Outposts extends infrastructure into customer premises."
      ],
      [
        "Local Zones",
        "A metro application needs low latency near users far from its parent Region.",
        "Local Zones extend selected regional services into metro areas."
      ],
      [
        "AWS Wavelength",
        "An application calls for compute close to a carrier network's mobile users.",
        "Wavelength places infrastructure at the telecommunications edge."
      ],
      [
        "Customer responsibility",
        "A self-managed EC2 guest OS needs security updates.",
        "The customer administers and patches the guest operating system."
      ],
      [
        "AWS responsibility",
        "A datacenter requires replacement power equipment.",
        "AWS operates the underlying facilities and hardware."
      ],
      [
        "Managed service",
        "A database team delegates host and engine infrastructure maintenance to RDS.",
        "A managed service shifts infrastructure tasks to AWS while customers retain data and access decisions."
      ],
      [
        "Acceptable Use Policy",
        "A team checks which uses of AWS services are prohibited.",
        "The policy defines prohibited uses of the platform."
      ]
    ],
    "final": [
      [
        "A team needs separation from an entire regional outage. Which boundary must its recovery copy cross?",
        "Region"
      ],
      [
        "An application has copies in two subnets but both share one failure zone. Which boundary should it diversify?",
        "Availability Zone"
      ],
      [
        "A hospital needs AWS infrastructure at its own site. What fits?",
        "AWS Outposts"
      ],
      [
        "Which identifier avoids ambiguity when accounts map zone letters differently?",
        "AZ ID"
      ],
      [
        "An application selects the hostname for a regional API call. What is that hostname's role?",
        "Service endpoint"
      ]
    ]
  },
  {
    "title": "Securing Your AWS Resources",
    "sections": [
      [
        "66",
        "Identity and access",
        "Protect root credentials with MFA. Distinguish users, groups, policies, roles and federation. Review a credential report for unused access. Design a read-only job that obtains temporary credentials."
      ],
      [
        "73",
        "Encryption",
        "Separate data at rest from data in transit. Identify where KMS-managed keys and TLS fit when a client uploads a file."
      ],
      [
        "74",
        "Compliance evidence",
        "Use Artifact to find AWS assurance reports. Explain which customer controls an auditor would still need to verify."
      ],
      [
        "74",
        "Security tools",
        "Match GuardDuty to threat detection, Inspector to vulnerability findings, Shield to DDoS protection, WAF to HTTP filtering and Security Hub to centralized findings."
      ]
    ],
    "cards": [
      [
        "Root user",
        "An account owner performs a task restricted to the original account identity.",
        "Protect root credentials and reserve root access for tasks that require it."
      ],
      [
        "MFA",
        "A password alone must be insufficient for interactive access.",
        "Multi-factor authentication requires another authentication factor."
      ],
      [
        "IAM user",
        "A persistent identity inside one account has its own IAM credentials.",
        "IAM users are long-lived account identities."
      ],
      [
        "IAM group",
        "Several IAM users need the same permissions as a team.",
        "Group policies apply permissions to the users in that group."
      ],
      [
        "IAM role",
        "An EC2 workload needs temporary credentials to read S3 objects.",
        "A role provides assumable permissions with temporary credentials."
      ],
      [
        "Federation",
        "Employees sign in through their existing corporate identity provider.",
        "Federation connects external authentication to AWS access."
      ],
      [
        "Least privilege",
        "A reporting job can read one bucket and cannot modify it.",
        "Grant only the actions and resources required."
      ],
      [
        "IAM policy",
        "A JSON document specifies allowed actions and resources.",
        "Policies express authorization decisions and conditions."
      ],
      [
        "Credential report",
        "An auditor needs a summary of IAM user key and password status.",
        "The report summarizes credential-related information for IAM users."
      ],
      [
        "Encryption at rest",
        "A security team protects data stored on a disk.",
        "At-rest encryption protects persisted data."
      ],
      [
        "Encryption in transit",
        "An application protects data traveling between client and endpoint.",
        "TLS protects traffic while it travels."
      ],
      [
        "AWS KMS",
        "An application needs centrally controlled cryptographic keys.",
        "KMS manages keys and integrates with many AWS services."
      ],
      [
        "AWS Artifact",
        "A compliance officer needs AWS assurance reports.",
        "Artifact provides access to compliance documents and agreements."
      ],
      [
        "Amazon GuardDuty",
        "A security team wants threat findings from suspicious account activity.",
        "GuardDuty detects potential threats using supported data sources."
      ],
      [
        "AWS WAF",
        "A public HTTP application needs rules that filter malicious request patterns.",
        "WAF evaluates web requests against application-layer rules."
      ]
    ],
    "final": [
      [
        "An EC2 application currently stores long-lived access keys. What identity can supply temporary credentials?",
        "IAM role"
      ],
      [
        "Which control narrows a read-only billing job to just the actions it needs?",
        "Least privilege"
      ],
      [
        "Which portal supplies an AWS audit report requested by procurement?",
        "AWS Artifact"
      ],
      [
        "A browser connects to an HTTPS endpoint. Which protection applies while the data travels?",
        "Encryption in transit"
      ],
      [
        "A company authenticates staff with its own identity provider before granting AWS access. Which mechanism is this?",
        "Federation"
      ]
    ]
  },
  {
    "title": "Working with Your AWS Resources",
    "sections": [
      [
        "82",
        "Management Console and tags",
        "Locate the account menu, Region selector and service shortcuts. Group resources using consistent project tags, use Tag Editor for bulk updates and recognize the mobile console as another management interface."
      ],
      [
        "95",
        "Command line",
        "The CLI submits API requests using credentials, configuration and a Region. Compare a browser action with a repeatable read-only command such as aws ec2 describe-regions."
      ],
      [
        "99",
        "Development kits",
        "An SDK lets application code call service APIs in its own language. Compare a Python SDK with mobile and IoT device libraries."
      ],
      [
        "100",
        "CloudWatch",
        "Follow one incident from metric to alarm to dashboard to logs. EventBridge builds on CloudWatch Events for event routing. Distinguish a numerical measurement from a log message."
      ],
      [
        "104",
        "CloudTrail",
        "Look for identity, action, time and resource in an event. Compare management and data events, recent event history and ongoing trail delivery. Log validation helps detect modified delivered logs."
      ],
      [
        "106",
        "Cost Explorer and Billing Conductor",
        "Group real costs by service or tag, review reservation coverage and utilization, and compare these views with custom pro forma billing groups."
      ],
      [
        "111",
        "AWS Config",
        "Configuration items build resource history. Snapshots capture recorded configurations, and managed or custom rules evaluate them against a policy."
      ],
      [
        "112",
        "Control Tower",
        "A landing zone gives multiple accounts a governed starting point. Explain how controls and account provisioning help standardize new environments."
      ],
      [
        "112",
        "License Manager",
        "Track licensing rules and usage across resources. Explain why counting installed software matters for a bring-your-own-license workload."
      ]
    ],
    "cards": [
      [
        "Management Console",
        "An operator wants to inspect resources through a browser interface.",
        "Service consoles expose resource controls and a Region selector."
      ],
      [
        "Resource Groups",
        "A team wants a view of related resources that share tags.",
        "Groups organize matching resources for operational work."
      ],
      [
        "Tag Editor",
        "An owner wants to locate and tag resources across supported services.",
        "Tag Editor supports bulk discovery and editing."
      ],
      [
        "AWS CLI",
        "A shell script must issue repeatable AWS API requests.",
        "The CLI exposes service operations as terminal commands."
      ],
      [
        "AWS SDK",
        "A Python or mobile application needs service calls integrated into its code.",
        "SDKs provide language-specific APIs and credential handling, including specialized device libraries."
      ],
      [
        "CloudWatch metrics",
        "An operator graphs instance CPU utilization over time.",
        "Metrics contain timestamped numerical measurements."
      ],
      [
        "CloudWatch alarm",
        "An operator wants a notification after CPU exceeds a threshold.",
        "Alarms evaluate metrics and can initiate actions."
      ],
      [
        "CloudWatch Logs",
        "An application needs searchable timestamped log messages.",
        "Log groups and streams organize application and system messages."
      ],
      [
        "CloudWatch dashboard",
        "An on-call team wants several operational charts on one screen.",
        "Dashboards combine widgets across monitored resources."
      ],
      [
        "CloudTrail",
        "An auditor asks which identity invoked a management API.",
        "CloudTrail records account activity including API events."
      ],
      [
        "AWS Config",
        "A reviewer needs configuration history and rule compliance for a resource.",
        "Config records resource configurations and evaluates rules."
      ],
      [
        "Cost Explorer",
        "Finance wants reservation usage and historical spend grouped by service.",
        "Cost Explorer provides cost and usage analysis."
      ],
      [
        "Billing Conductor",
        "A provider wants custom pro forma billing views for internal customers.",
        "Billing Conductor supports billing groups and custom pricing views."
      ],
      [
        "Control Tower",
        "A team wants a governed multi-account landing zone.",
        "Control Tower orchestrates account setup and controls."
      ],
      [
        "License Manager",
        "A company must track software usage against licensing rules.",
        "License Manager helps manage license consumption."
      ]
    ],
    "final": [
      [
        "Which service helps distinguish who changed a security group from what its resulting configuration was?",
        "CloudTrail"
      ],
      [
        "Which service evaluates a rule that checks whether a resource has an approved configuration?",
        "AWS Config"
      ],
      [
        "A help desk needs a single page with memory and request-rate charts. What should it build?",
        "CloudWatch dashboard"
      ],
      [
        "A developer imports a language library to interact with AWS from an application. Which interface is this?",
        "AWS SDK"
      ],
      [
        "A team wants an alert when a metric crosses a threshold for several periods. What should it configure?",
        "CloudWatch alarm"
      ]
    ]
  },
  {
    "title": "The Core Compute Services",
    "sections": [
      [
        "120",
        "Deploying EC2",
        "Choose an AMI, instance family and storage type for a Windows server. Compare EBS persistence with instance store. Match on-demand, commitment-based, dedicated and interruptible capacity to workload constraints."
      ],
      [
        "127",
        "Managed deployments",
        "Compare a bundled Lightsail VPS with an Elastic Beanstalk environment that provisions resources for uploaded code. Identify who maintains the application."
      ],
      [
        "128",
        "Containers and functions",
        "A container packages dependencies. ECS or EKS orchestrates containers, Fargate supplies managed compute, and Lambda invokes functions on events. Trace a photo-processing job through these choices."
      ]
    ],
    "cards": [
      [
        "Amazon EC2",
        "An engineer needs full control over a Windows virtual server.",
        "EC2 provides configurable virtual machines."
      ],
      [
        "AMI",
        "A team wants to launch several servers from the same OS and software image.",
        "An Amazon Machine Image supplies the boot image and block-device mapping."
      ],
      [
        "Instance type",
        "An application requires a specific CPU, memory and networking profile.",
        "Instance families and sizes determine available hardware resources."
      ],
      [
        "EBS",
        "An instance needs persistent block storage independent of its physical host.",
        "EBS volumes retain data across instance stops and can be snapshotted."
      ],
      [
        "Instance store",
        "A worker needs disposable high-speed scratch space on its host.",
        "Instance store is ephemeral and local to the host."
      ],
      [
        "On-Demand Instances",
        "An unpredictable short test needs EC2 without a commitment.",
        "On-Demand pricing charges for use without a long-term commitment."
      ],
      [
        "Spot Instances",
        "A batch job can checkpoint and tolerate interruptions for lower compute cost.",
        "Spot uses spare capacity that AWS can reclaim."
      ],
      [
        "Reserved Instances",
        "A company wants a term-based EC2 billing discount for matching usage.",
        "An RI applies discounts based on reservation attributes."
      ],
      [
        "Dedicated Host",
        "Licensing requires visibility and control over a physical EC2 server.",
        "Dedicated Hosts allocate a physical host to a customer."
      ],
      [
        "Lightsail",
        "A small website needs a simple VPS bundle with predictable components.",
        "Lightsail bundles common compute, storage and networking resources."
      ],
      [
        "Elastic Beanstalk",
        "A developer uploads application code and wants a managed deployment environment.",
        "Beanstalk handles provisioning and deployment of the application environment."
      ],
      [
        "Container image",
        "A team packages an application with its runtime dependencies.",
        "A container image is a portable application artifact."
      ],
      [
        "Amazon ECS",
        "A team needs an AWS-native orchestrator for container tasks.",
        "ECS schedules and manages containers."
      ],
      [
        "AWS Fargate",
        "A team uses a container orchestrator but wants AWS to manage worker capacity.",
        "Fargate supplies serverless compute for containers."
      ],
      [
        "AWS Lambda",
        "A small function should run in response to an S3 upload.",
        "Lambda runs event-driven code with managed scaling."
      ]
    ],
    "final": [
      [
        "Which storage choice fits temporary rebuildable data that can disappear on host loss?",
        "Instance store"
      ],
      [
        "Which purchase option fits interruption-tolerant rendering workers?",
        "Spot Instances"
      ],
      [
        "Which artifact supplies the initial OS when a new EC2 VM boots?",
        "AMI"
      ],
      [
        "A team moves its ECS tasks away from self-managed EC2 workers. Which compute option fits?",
        "AWS Fargate"
      ],
      [
        "Which service can deploy a web app while still exposing its underlying environment resources?",
        "Elastic Beanstalk"
      ]
    ]
  },
  {
    "title": "The Core Storage Services",
    "sections": [
      [
        "138",
        "S3 objects and buckets",
        "Read and write objects by bucket and key. Compare access frequency, retrieval delay and durability requirements across storage classes. Review bucket policies, encryption, versioning and lifecycle rules."
      ],
      [
        "145",
        "Archiving with Glacier",
        "The book covers archives, vaults and retrieval tiers. Distinguish the historical vault model from S3 Glacier storage classes. Decide how long a restore can wait before selecting a tier."
      ],
      [
        "146",
        "Storage Gateway",
        "Match file access to File Gateway, iSCSI volumes to Volume Gateway and virtual tape libraries to Tape Gateway. Identify which existing interface a migration must preserve."
      ],
      [
        "148",
        "Snow Family",
        "Compare the guide’s Snowcone, Snowball and Snowmobile examples by scale and connectivity. Explain when copying data offline could beat a network transfer. Treat the guide’s device lineup as historical."
      ],
      [
        "151",
        "Other storage-related services",
        "Match partner file transfers to Transfer Family, managed Windows shares to FSx and server replication for recovery to Elastic Disaster Recovery."
      ]
    ],
    "cards": [
      [
        "S3 object",
        "A backup application uploads a file identified by a key and associated metadata.",
        "S3 stores data as objects inside buckets."
      ],
      [
        "S3 bucket",
        "A team needs a named container for object keys and access settings.",
        "A bucket is the top-level S3 container."
      ],
      [
        "S3 Intelligent-Tiering",
        "Access frequency is uncertain and changes over time.",
        "Intelligent-Tiering can move eligible objects between access tiers."
      ],
      [
        "S3 Standard-IA",
        "Infrequently accessed regional data needs millisecond retrieval and multi-AZ resilience.",
        "Standard-IA trades retrieval charges for lower storage cost."
      ],
      [
        "S3 Glacier Deep Archive",
        "A retention archive tolerates hours of retrieval delay.",
        "Deep Archive is designed for long-lived rarely recovered data."
      ],
      [
        "Bucket policy",
        "A team specifies which principals may perform actions on a bucket or its objects.",
        "A bucket policy grants or restricts resource-based access."
      ],
      [
        "S3 Versioning",
        "An accidental overwrite should leave the previous object recoverable.",
        "Versioning retains successive object versions."
      ],
      [
        "Lifecycle rule",
        "Objects should transition to colder storage after a specified age.",
        "Lifecycle rules automate transitions and expiration."
      ],
      [
        "S3 File Gateway",
        "On-premises software requires a file interface backed by objects in S3.",
        "File Gateway maps file access to S3 storage."
      ],
      [
        "Volume Gateway",
        "An on-premises application needs iSCSI block volumes with cloud-backed protection.",
        "Volume Gateway exposes block storage to local applications."
      ],
      [
        "Tape Gateway",
        "Existing backup software expects a virtual tape library.",
        "Tape Gateway presents virtual tapes for hybrid backups."
      ],
      [
        "Snow Family",
        "The book describes shipping physical devices when network transfer is impractical.",
        "Review Snowcone, Snowball and Snowmobile as the book's historical offline transfer examples."
      ],
      [
        "AWS Transfer Family",
        "A partner uploads files over managed SFTP.",
        "Transfer Family provides managed file-transfer protocols."
      ],
      [
        "Amazon FSx",
        "An organization needs a managed Windows-compatible file server.",
        "FSx includes managed file systems such as Windows File Server."
      ],
      [
        "Elastic Disaster Recovery",
        "A team needs continuous replication to support recovery of servers in AWS.",
        "DRS replicates source servers and helps launch recovery instances."
      ]
    ],
    "final": [
      [
        "Which setting would let an analyst recover yesterday's version of an overwritten object?",
        "S3 Versioning"
      ],
      [
        "Which feature can expire old object versions on a schedule?",
        "Lifecycle rule"
      ],
      [
        "Which managed service meets an external partner's SFTP protocol requirement?",
        "AWS Transfer Family"
      ],
      [
        "A backup client insists on a tape-library interface. What should the architect identify?",
        "Tape Gateway"
      ],
      [
        "Which storage class fits long-retention data when a restore can wait many hours?",
        "S3 Glacier Deep Archive"
      ]
    ]
  },
  {
    "title": "The Core Database Services",
    "sections": [
      [
        "160",
        "Database models and caching",
        "Compare relational joins with key-value access. ElastiCache accelerates repeat reads. MemoryDB supports a durable in-memory primary database. Choose based on the application’s access pattern."
      ],
      [
        "164",
        "RDS engines and recovery",
        "Review engine and license choices, instance classes, storage and backups. Contrast vertical scaling, read replicas and Multi-AZ failover. Set an RPO before choosing backup or migration methods."
      ],
      [
        "169",
        "DynamoDB",
        "Tables hold items identified by primary keys. Partitions distribute load. Compare a query using a key condition with scanning every item."
      ],
      [
        "171",
        "Redshift",
        "Use a warehouse for large analytical queries. Contrast a quarterly revenue aggregation with an individual order update."
      ],
      [
        "172",
        "Analytics services",
        "Map incoming events to Kinesis, Kafka workloads to MSK, Spark jobs to EMR and indexed search to OpenSearch. Data Exchange provides third-party datasets."
      ]
    ],
    "cards": [
      [
        "Relational database",
        "An order system joins customers and purchases using SQL.",
        "Relational engines organize data in related tables."
      ],
      [
        "Amazon RDS",
        "A team wants a managed relational engine with database backups and maintenance support.",
        "RDS automates infrastructure tasks for supported database engines."
      ],
      [
        "Read replica",
        "Read traffic is saturating a primary database.",
        "A replica can serve read queries and reduce primary read load."
      ],
      [
        "Multi-AZ deployment",
        "A production RDS database needs automatic failover to another zone.",
        "Multi-AZ improves availability across AZ failures."
      ],
      [
        "Recovery point objective",
        "The business specifies how much recent data it can afford to lose.",
        "RPO expresses tolerable data loss measured in time."
      ],
      [
        "DynamoDB",
        "An application needs a managed key-value and document database with low-latency access.",
        "DynamoDB distributes data across partitions."
      ],
      [
        "Query",
        "An application reads DynamoDB items using a partition key condition.",
        "A query uses a key condition to narrow retrieval."
      ],
      [
        "Scan",
        "A process examines every item in a DynamoDB table.",
        "A scan reads across the table and can consume substantial capacity."
      ],
      [
        "ElastiCache",
        "Repeated database reads should be served from an in-memory cache.",
        "ElastiCache helps reduce read latency and backend demand."
      ],
      [
        "MemoryDB",
        "A team needs a durable in-memory primary database.",
        "MemoryDB combines in-memory access with durable persistence."
      ],
      [
        "Redshift",
        "Analysts aggregate large historical datasets in a SQL data warehouse.",
        "Redshift is optimized for analytical queries."
      ],
      [
        "Kinesis Data Streams",
        "A team collects and processes a continuous stream of events.",
        "Data streams support real-time ingestion and consumers."
      ],
      [
        "Amazon MSK",
        "A team needs managed Apache Kafka brokers.",
        "MSK runs the Kafka infrastructure for streaming workloads."
      ],
      [
        "Amazon EMR",
        "A data platform runs distributed Spark processing jobs.",
        "EMR manages big data processing frameworks."
      ],
      [
        "OpenSearch Service",
        "A team indexes text logs and searches them interactively.",
        "OpenSearch supports indexed search and log analytics."
      ]
    ],
    "final": [
      [
        "Which RDS feature fits a primary that needs help serving many read-only reports?",
        "Read replica"
      ],
      [
        "Which metric answers how much committed database history a recovery plan can lose?",
        "Recovery point objective"
      ],
      [
        "A dashboard aggregates billions of historical sales rows for business intelligence. Which warehouse fits?",
        "Redshift"
      ],
      [
        "Which DynamoDB operation can efficiently retrieve items that share a known partition key?",
        "Query"
      ],
      [
        "A team's existing stream processors depend on Kafka APIs. Which managed service fits?",
        "Amazon MSK"
      ]
    ]
  },
  {
    "title": "The Core Networking Services",
    "sections": [
      [
        "184",
        "VPC networking and security",
        "Sketch a CIDR range, subnet, route and internet gateway. Compare security groups with network ACLs. Distinguish peering, VPN and Direct Connect. Compare Global Accelerator, Network Firewall, Firewall Manager and WAF by traffic type and scope."
      ],
      [
        "189",
        "Route 53",
        "Trace a query from a domain name to a record in a hosted zone. Compare simple, weighted, latency and failover routing. Health checks and traffic policies influence which endpoint is returned."
      ],
      [
        "192",
        "CloudFront",
        "Identify viewer, distribution, cached object and origin. Explain why reducing repeated origin requests can improve latency."
      ]
    ],
    "cards": [
      [
        "VPC",
        "A company wants a logically isolated network with a chosen address range.",
        "A VPC defines a regional virtual network."
      ],
      [
        "CIDR block",
        "An architect specifies 10.0.0.0/16 as an address range.",
        "CIDR notation identifies a network prefix and its size."
      ],
      [
        "Subnet",
        "A team needs a segment of its VPC inside one Availability Zone.",
        "Each subnet belongs to one AZ."
      ],
      [
        "Internet gateway",
        "A public subnet needs a route target for internet connectivity.",
        "An internet gateway connects a VPC to the internet when routing and addressing permit."
      ],
      [
        "Security group",
        "An instance needs stateful traffic rules attached to its network interface.",
        "Security groups allow traffic and track connections."
      ],
      [
        "Network ACL",
        "A subnet needs stateless allow and deny rules.",
        "Network ACLs evaluate inbound and outbound traffic separately."
      ],
      [
        "VPC peering",
        "Two VPCs need private routing directly between them.",
        "A peering connection links compatible VPC address spaces."
      ],
      [
        "Site-to-Site VPN",
        "A branch router needs encrypted tunnels over the public internet to AWS.",
        "A VPN uses IPsec tunnels between networks."
      ],
      [
        "Direct Connect",
        "A company wants a dedicated network connection from its facility to AWS.",
        "Direct Connect provides private connectivity through a connection location."
      ],
      [
        "Global Accelerator",
        "A global application wants static anycast IPs and health-based routing over the AWS network.",
        "Global Accelerator directs network traffic to healthy regional endpoints."
      ],
      [
        "Network Firewall",
        "A VPC needs a managed network-layer inspection firewall.",
        "AWS Network Firewall inspects traffic routed through its endpoints."
      ],
      [
        "Firewall Manager",
        "A security team wants consistent firewall policies across organization accounts.",
        "Firewall Manager centralizes policy administration."
      ],
      [
        "AWS WAF",
        "A public web app must filter requests based on HTTP patterns.",
        "WAF inspects application-layer web traffic."
      ],
      [
        "Route 53",
        "A domain needs authoritative DNS records and health-aware routing.",
        "Route 53 hosts zones and supports DNS routing policies."
      ],
      [
        "CloudFront",
        "Global readers should download cached content from nearby edge sites.",
        "CloudFront is a content delivery network."
      ]
    ],
    "final": [
      [
        "Which control can explicitly deny a subnet's incoming traffic based on ordered rules?",
        "Network ACL"
      ],
      [
        "A team needs a domain's DNS records published in a hosted zone. Which service fits?",
        "Route 53"
      ],
      [
        "Which option gives an office a dedicated network circuit to AWS?",
        "Direct Connect"
      ],
      [
        "Which service caches frequently requested web assets close to readers?",
        "CloudFront"
      ],
      [
        "Which control automatically allows return traffic for an allowed outbound instance connection?",
        "Security group"
      ]
    ]
  },
  {
    "title": "Automating Your AWS Workloads",
    "sections": [
      [
        "200",
        "Automation approaches",
        "Write down the steps to create a server, then describe its desired state. The first is imperative. The second is declarative. Infrastructure as code makes either approach reviewable and repeatable."
      ],
      [
        "201",
        "CloudFormation",
        "A template describes resources. A stack is a deployment of that template. Contrast managing a stack with issuing a series of CLI commands."
      ],
      [
        "204",
        "Developer tools",
        "Follow code from a Git repository through CodeBuild, CodeDeploy and CodePipeline. CodeArtifact holds packages. Read CodeCommit and CodeStar in the context of the guide’s developer-tool lineup."
      ],
      [
        "210",
        "EC2 Auto Scaling",
        "A launch template specifies how instances start. A group maintains minimum, desired and maximum capacity. Compare scheduled actions with metric-driven scaling and the guide’s older launch configurations."
      ],
      [
        "211",
        "Configuration management",
        "Systems Manager supports inventory, patching and fleet operations. The book discusses Chef and Puppet through OpsWorks as historical examples of configuration management."
      ]
    ],
    "cards": [
      [
        "Imperative automation",
        "A script lists the exact API calls to run in order.",
        "An imperative procedure specifies the steps to perform."
      ],
      [
        "Declarative automation",
        "An engineer describes the desired infrastructure state.",
        "A declarative engine determines operations to reach that state."
      ],
      [
        "CloudFormation template",
        "A team defines resources in a reusable JSON or YAML document.",
        "A template declares resources and their relationships."
      ],
      [
        "CloudFormation stack",
        "An operator manages a deployed collection of template resources as one unit.",
        "A stack is an instantiated template."
      ],
      [
        "CodeCommit",
        "The book describes an AWS-hosted Git service for source control.",
        "CodeCommit is the source repository service discussed in this chapter."
      ],
      [
        "CodeBuild",
        "A build service compiles code and runs tests.",
        "CodeBuild runs build commands in managed environments."
      ],
      [
        "CodeDeploy",
        "An application revision needs a controlled rollout to deployment targets.",
        "CodeDeploy automates releases to supported compute targets."
      ],
      [
        "CodePipeline",
        "Changes should flow through source, build, test and deploy stages.",
        "CodePipeline orchestrates release stages."
      ],
      [
        "CodeArtifact",
        "Developers need a managed repository of software packages.",
        "CodeArtifact stores and serves package dependencies."
      ],
      [
        "Launch template",
        "New EC2 workers need consistent image, instance and network settings.",
        "A launch template captures versioned launch parameters."
      ],
      [
        "Auto Scaling group",
        "A fleet must maintain a desired number of healthy EC2 instances.",
        "The group replaces unhealthy instances and manages capacity within bounds."
      ],
      [
        "Target tracking",
        "A fleet should adjust capacity to hold average utilization near a target.",
        "A target tracking policy adjusts scaling based on a metric."
      ],
      [
        "Scheduled scaling",
        "A known daily demand spike requires more instances before it begins.",
        "Scheduled actions adjust capacity at planned times."
      ],
      [
        "Systems Manager",
        "An operator needs fleet inventory, patching and administration.",
        "Systems Manager centralizes operations for managed nodes."
      ],
      [
        "OpsWorks",
        "The book describes historical Chef and Puppet configuration-management offerings.",
        "OpsWorks appears in the guide as an earlier configuration-management approach."
      ]
    ],
    "final": [
      [
        "Which artifact can deploy the same infrastructure definition to another environment?",
        "CloudFormation template"
      ],
      [
        "Which service coordinates a release that invokes a separate build and deployment stage?",
        "CodePipeline"
      ],
      [
        "Which policy fits demand that should hold CPU utilization around a chosen target?",
        "Target tracking"
      ],
      [
        "Which component replaces an unhealthy fleet member to maintain desired capacity?",
        "Auto Scaling group"
      ],
      [
        "A developer wants a private package feed for internal libraries. What fits?",
        "CodeArtifact"
      ]
    ]
  },
  {
    "title": "Common Use-Case Scenarios",
    "sections": [
      [
        "222",
        "Well-Architected reviews",
        "Review reliability, performance efficiency, security, cost optimization, operational excellence and sustainability. Use the Well-Architected Tool to document risks. Identify which pillar your proposed improvement serves."
      ],
      [
        "226",
        "Highly available web application",
        "Trace a request through an Application Load Balancer to healthy targets in multiple AZs. A security group controls access, a launch template defines new instances and an Auto Scaling group maintains the fleet."
      ],
      [
        "234",
        "Static website hosting",
        "Map HTML and image files to S3 objects. Plan index and error pages. For private-bucket delivery over HTTPS, use CloudFront with an S3 bucket origin and origin access control."
      ],
      [
        "236",
        "Machine learning services",
        "Match text meaning to Comprehend, enterprise search to Kendra, conversations to Lex, images to Rekognition, model development to SageMaker, document extraction to Textract, speech transcription to Transcribe and language conversion to Translate."
      ]
    ],
    "cards": [
      [
        "Reliability",
        "A team tests restoring service after a dependency failure.",
        "The reliability pillar focuses on recovery and continued operation."
      ],
      [
        "Performance efficiency",
        "A team benchmarks instance families against workload latency requirements.",
        "Performance efficiency matches resources to workload needs."
      ],
      [
        "Security",
        "A team reviews identity controls and data protection in its architecture.",
        "The security pillar addresses protection of information and systems."
      ],
      [
        "Cost optimization",
        "A team removes idle capacity after checking workload requirements.",
        "Cost optimization seeks business value for spending."
      ],
      [
        "Operational excellence",
        "An operations team improves deployment runbooks after incidents.",
        "Operational excellence includes operating and evolving workloads effectively."
      ],
      [
        "Sustainability",
        "A team reduces the resources required per successful transaction.",
        "Sustainability addresses environmental impact and efficient resource use."
      ],
      [
        "Well-Architected Tool",
        "A team wants a structured review of architecture risks against AWS guidance.",
        "The tool supports workload reviews across framework pillars."
      ],
      [
        "Application Load Balancer",
        "A website routes HTTP requests across healthy application targets.",
        "An ALB handles application-layer routing and target health checks."
      ],
      [
        "Auto Scaling group",
        "A website needs new EC2 instances as demand increases.",
        "An Auto Scaling group manages fleet size and health."
      ],
      [
        "S3 static hosting",
        "A site serves prebuilt HTML, CSS and images without server-side execution.",
        "S3 stores static site objects. CloudFront can provide HTTPS delivery."
      ],
      [
        "Amazon Comprehend",
        "A team wants sentiment and entity analysis for customer comments.",
        "Comprehend applies natural language processing to text."
      ],
      [
        "Amazon Lex",
        "A support team needs a conversational interface for customer intents.",
        "Lex supports voice and text bot interactions."
      ],
      [
        "Amazon Rekognition",
        "A photo catalog needs image label detection.",
        "Rekognition analyzes images and video."
      ],
      [
        "Amazon Textract",
        "An application extracts form fields from scanned documents.",
        "Textract recognizes text and document structure."
      ],
      [
        "Amazon Transcribe",
        "A contact center needs written transcripts of recorded calls.",
        "Transcribe converts speech to text."
      ]
    ],
    "final": [
      [
        "Which pillar would guide a team conducting a recovery exercise after a simulated AZ outage?",
        "Reliability"
      ],
      [
        "What should distribute incoming web requests to healthy instances while a separate group scales them?",
        "Application Load Balancer"
      ],
      [
        "Which service turns a scanned invoice into machine-readable form fields?",
        "Amazon Textract"
      ],
      [
        "A team needs a transcript before analyzing call sentiment. Which service performs the first step?",
        "Amazon Transcribe"
      ],
      [
        "A team documents operational procedures and revises them after every deployment. Which pillar fits?",
        "Operational excellence"
      ]
    ]
  }
];
const clfServices = [
  [
    "266",
    "AWS Activate",
    "Startup teams explore eligible credits, technical resources and business support. Check eligibility before budgeting for credits."
  ],
  [
    "266",
    "Amazon EventBridge",
    "Route an application or AWS service event to a matching target using rules on an event bus."
  ],
  [
    "266",
    "AppStream 2.0",
    "The guide uses this name for streaming individual desktop applications to users. Compare that experience with a full virtual desktop."
  ],
  [
    "267",
    "Amazon Athena",
    "Run SQL directly against data in S3. The query engine removes the need to run your own analytics cluster."
  ],
  [
    "267",
    "AWS Amplify",
    "Build and host web or mobile application frontends and integrate backend capabilities."
  ],
  [
    "267",
    "AWS AppSync",
    "Provide a managed GraphQL API that retrieves data from multiple sources."
  ],
  [
    "267",
    "AWS Batch",
    "Schedule queued batch jobs and match jobs to compute resources."
  ],
  [
    "268",
    "AWS CloudShell",
    "Open a browser-based shell with AWS CLI tools for interactive administration."
  ],
  [
    "268",
    "AWS Device Farm",
    "Test mobile applications against hosted real devices."
  ],
  [
    "268",
    "AWS Step Functions",
    "Coordinate multistep workflows with states, branching, retries and service integrations."
  ],
  [
    "268",
    "AWS Backup",
    "Set centralized backup policies, retention schedules and restore procedures across supported services."
  ],
  [
    "269",
    "Amazon Cognito",
    "Add customer sign-up, sign-in and token-based authentication to an application."
  ],
  [
    "269",
    "Amazon Connect",
    "Operate a cloud contact center with call routing and customer-service workflows."
  ],
  [
    "269",
    "AWS DMS",
    "Move database data and replicate ongoing changes during a migration. Assess schema conversion separately."
  ],
  [
    "269",
    "Amazon EFS",
    "Mount shared elastic file storage from supported Linux workloads using NFS."
  ],
  [
    "270",
    "Amazon EMR",
    "Process large datasets using distributed frameworks such as Spark and Hadoop."
  ],
  [
    "270",
    "AWS Glue",
    "Catalog datasets and run managed data integration and transformation jobs."
  ],
  [
    "270",
    "Amazon Inspector",
    "Identify software vulnerabilities and exposure findings on supported workloads."
  ],
  [
    "270",
    "AWS IoT Core",
    "Connect devices to the cloud and exchange messages through managed IoT endpoints."
  ],
  [
    "270",
    "AWS IoT Greengrass",
    "Run application logic on edge devices, including when connectivity is intermittent."
  ],
  [
    "271",
    "AWS IQ",
    "The guide describes a marketplace for hiring AWS-certified independent experts. Recognize this as a historical offering."
  ],
  [
    "271",
    "Amazon Kinesis",
    "Ingest and process streams of records. Compare continuous input with a one-time batch load."
  ],
  [
    "271",
    "Amazon Macie",
    "Discover sensitive information such as personal identifiers in S3 data."
  ],
  [
    "271",
    "AWS Managed Services",
    "Delegate aspects of day-to-day infrastructure operations to an AWS managed operations service."
  ],
  [
    "272",
    "Amazon Neptune",
    "Model and query relationships in a graph, such as dependencies between assets."
  ],
  [
    "272",
    "Amazon SQS",
    "Decouple producers and consumers through a durable message queue."
  ],
  [
    "272",
    "Amazon WorkDocs",
    "The guide describes managed document storage and collaboration. Study its historical purpose."
  ],
  [
    "272",
    "Amazon WorkSpaces",
    "Provide a cloud-hosted desktop environment to an end user."
  ],
  [
    "272",
    "AWS X-Ray",
    "Trace requests across application components to investigate latency or errors."
  ]
];
