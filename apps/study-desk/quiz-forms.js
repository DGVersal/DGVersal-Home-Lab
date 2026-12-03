// Parallel case questions keyed by chapter and correct answer.
const quizScenarios = [
  {
    "High availability": [
      "One checkout server fails during a sale, but another keeps taking orders. Which design goal did that redundancy meet?",
      "An outage drill takes one host offline. Customers can still pay even though capacity has fallen. Which property did the drill demonstrate?"
    ],
    "Horizontal scaling": [
      "A service needs more capacity, but each worker must keep its current size. Which scaling approach adds workers?",
      "Four smaller workers replace two larger ones. Which scaling mechanism increases capacity through worker count?"
    ],
    "Vertical scaling": [
      "A single-threaded legacy application can only run on one machine. Which scaling approach gives that machine more memory?",
      "You cannot add a second copy of a database process. Which approach increases capacity by changing the machine it runs on?"
    ],
    "Elasticity": [
      "Demand doubles at noon and falls by evening. Which property lets capacity follow demand in both directions?",
      "A fleet expands during a sale yet stays oversized overnight. Which cloud characteristic is only partly implemented?"
    ],
    "Metered usage": [
      "Two teams run identical machines for different lengths of time. Which characteristic explains the difference in their usage records?",
      "Which capability lets finance attribute compute consumption using runtime instead of the number of machines ordered?"
    ],
    "Virtualization": [
      "Two isolated operating systems run on one physical host. Which technology makes that possible?",
      "A new server is provisioned without buying another physical machine. Which technology partitions the existing host into independent guests?"
    ],
    "IaaS": [
      "Your team needs to patch the guest OS and install a custom driver. Which service model gives that control?",
      "A vendor runs the physical servers, while you choose the operating system image and patch schedule. Which model have you selected?"
    ],
    "PaaS": [
      "Developers supply application code and choose a supported runtime. The provider patches the platform. Which model fits?",
      "A team wants control of its application releases but wants someone else to maintain the application runtime. Which service model fits?"
    ],
    "SaaS": [
      "A department needs email accounts without deploying a mail server or an application. Which model delivers the finished product?",
      "Users configure preferences in a provider-operated business application. Which model places application maintenance with the provider?"
    ],
    "Serverless compute": [
      "A file upload should trigger a short function. The team wants no server fleet to size. Which compute model fits?",
      "Code runs only when an event arrives, and the provider provisions the execution environment. Which compute approach is this?"
    ],
    "Capital expenditure": [
      "Finance buys servers now for a project expected to run for five years. How is that upfront investment classified?",
      "Which expense would appear when a company purchases its own data-center equipment before demand is known?"
    ],
    "Variable expense": [
      "A project's monthly compute bill rises and falls with hours consumed. Which spending category is this?",
      "A team avoids purchasing hardware and instead pays more during busy months. Which expense type replaces the upfront investment?"
    ],
    "Economies of scale": [
      "A provider buys equipment in quantities that lower its average unit cost. Which economic effect is at work?",
      "Two companies use the same technology, but the larger buyer negotiates lower costs per server. Which cloud economics principle explains this?"
    ],
    "Agility": [
      "A team provisions a test environment today and discards it tomorrow after gathering feedback. Which business advantage matters most?",
      "An idea that once waited weeks for hardware can now be tested before the next planning meeting. Which cloud benefit shortened that cycle?"
    ],
    "Physical security": [
      "An auditor asks who controls entry to the building that houses AWS servers. Which security domain is under discussion?",
      "Badge readers and locked server cages protect which layer of the cloud environment?"
    ]
  },
  {
    "AWS Free Tier": [
      "Before running a lab, where should a learner check whether a qualifying AWS usage offer applies to their account?",
      "A learner has a small lab budget. Which AWS program's account-specific terms should they check before assuming usage is covered?"
    ],
    "Usage tracking": [
      "A lab has an allowance. Which activity tells you how much of it the lab has consumed so far?",
      "The published rate is known. What should a learner monitor to determine how close the account is to exhausting an allowance?"
    ],
    "AWS Pricing Calculator": [
      "An architect has proposed two environments. Which tool models their monthly charges before deployment?",
      "Finance needs a forecast from proposed instance sizes, hours and transfer volumes. Which tool accepts those assumptions?"
    ],
    "Service pricing page": [
      "You need the published unit price for one service in a chosen Region. Which reference should you consult?",
      "An estimate depends on whether retrieval incurs a charge. Where would you verify the service-specific rate and its billing unit?"
    ],
    "AWS Budgets": [
      "Which tool can notify a project owner when forecast spending exceeds a chosen threshold?",
      "An engineer wants an alert at 80 percent of a monthly cost target. Which feature should they configure?"
    ],
    "Cost Explorer": [
      "The bill rose last month. Which tool can group historical spend by service to investigate the change?",
      "Which tool lets finance filter prior spending by account and compare daily trends without designing a new environment?"
    ],
    "Billing dashboard": [
      "An owner wants a quick account-level snapshot of current charges. Which billing view should they open first?",
      "Which view gives a billing contact a high-level summary before they drill into cost trends?"
    ],
    "Service Quotas": [
      "A launch failed at an account limit despite spare budget. Where should you check the applied limit?",
      "Two accounts have different permitted capacities in the same Region. Which console shows their applied quotas?"
    ],
    "Quota increase request": [
      "The required capacity exceeds an adjustable limit. What should the owner submit before launch?",
      "A deployment needs more instances than the account permits. Which action addresses the constraint after the applied limit is confirmed?"
    ],
    "AWS Organizations": [
      "How can a company centrally group AWS accounts into organizational units and govern them?",
      "Which service provides an account hierarchy on which centrally managed governance policies can operate?"
    ],
    "Consolidated billing": [
      "Accounting wants one payer relationship for several accounts while preserving their separation. Which capability fits?",
      "Separate development accounts should keep separate resources but roll their charges into one bill. Which billing feature supports this?"
    ],
    "Cost allocation tags": [
      "Which metadata should finance activate to group eligible charges by project across shared accounts?",
      "Two apps use the same service in one account. Which billing dimension can reflect their respective cost-center labels?"
    ],
    "Data transfer": [
      "A design moves a large dataset repeatedly between Regions. Which pricing component should be checked first?",
      "Two architectures use identical compute, but one sends more bytes across a billing boundary. Which cost category explains the difference?"
    ],
    "On-Demand pricing": [
      "Demand is uncertain and finance will make no term commitment. Which compute pricing model fits?",
      "A brief noninterruptible experiment may end tomorrow. Which pricing option avoids a long-term usage commitment?"
    ],
    "Savings Plans": [
      "A team expects steady eligible compute spending and can commit to a dollar amount per hour. Which pricing instrument fits?",
      "Finance wants discounted eligible compute usage in exchange for a term commitment measured in hourly spend. What should it evaluate?"
    ]
  },
  {
    "Basic Support": [
      "An account owner needs billing help and self-service resources with the included support offering. Which plan is the starting point?",
      "A learner needs account assistance but has no paid technical support subscription. Which included support tier applies?"
    ],
    "AWS Support plan comparison": [
      "A buyer must verify which support offering meets current coverage requirements. Which reference should guide the purchase?",
      "A procurement document quotes older response times. Where should the buyer compare current plan entitlements?"
    ],
    "Technical support case": [
      "An eligible customer needs an AWS engineer to investigate a service integration failure. Which kind of case fits?",
      "A supported production deployment fails with reproducible API errors and no dispute about charges. What should the owner open?"
    ],
    "Billing support case": [
      "A charge remains unexplained after reconciling usage. Which kind of case should the payer open?",
      "The application is healthy but an invoice needs investigation. Which support case category fits?"
    ],
    "Case severity": [
      "Two incidents have similar errors but very different business impact. Which case setting should reflect that difference?",
      "A noncritical issue becomes a production outage. Which case attribute should the support contact reassess?"
    ],
    "Response target": [
      "The support agreement specifies a time for initial contact. What does that timing describe?",
      "An executive interprets an initial-contact goal as a repair deadline. Which term actually describes the promised response metric?"
    ],
    "Technical account manager": [
      "An eligible customer wants a named advisor to coordinate proactive operational reviews. Which role serves that need?",
      "Leadership wants ongoing account-specific technical guidance across incidents and planning. Which support role should it consult?"
    ],
    "AWS Professional Services": [
      "A company wants AWS consultants to help deliver a migration project. Which organization offers that engagement?",
      "An enterprise needs hands-on consulting for a planned transformation rather than incident handling. Which AWS organization fits?"
    ],
    "AWS documentation": [
      "An engineer needs authoritative API parameter definitions and examples for a runbook. Which source fits?",
      "Before using a CLI option, where should an engineer verify its officially supported syntax?"
    ],
    "AWS re:Post": [
      "A practitioner wants a community discussion about a design pattern. Which AWS knowledge platform fits?",
      "A team wants to search previously answered technical questions and ask the AWS community for alternatives. Where should it go?"
    ],
    "AWS Trusted Advisor": [
      "Which service inspects an AWS environment for recommendations across categories such as cost and resilience?",
      "A team wants account-specific advisory checks rather than a general best-practices article. Which service supplies them?"
    ],
    "Cost optimization check": [
      "An advisory finding flags resources paid for but rarely used. Which check category should own it?",
      "A team prioritizes recommendations that reduce avoidable spending. Which type of advisory check fits that goal?"
    ],
    "Fault tolerance check": [
      "An advisory finding identifies a deployment concentrated in one failure domain. Which category applies?",
      "A recovery review seeks checks about redundancy and service continuity. Which category is relevant?"
    ],
    "Service limits check": [
      "An advisory check flags an account approaching its permitted resource count. Which check category is responsible?",
      "Which category would warn about approaching account capacity ceilings before another deployment fails?"
    ],
    "AWS Health": [
      "An owner wants to know whether a scheduled AWS event affects specific account resources. Which service should they inspect?",
      "Internal metrics look normal, but AWS has sent an account-specific maintenance notice. Where should operations review the event?"
    ]
  },
  {
    "Region": [
      "A recovery site must survive the loss of every AZ in its primary geographic area. Which boundary must it cross?",
      "A data-residency decision selects the geographic area in which to deploy. Which AWS location concept is being selected?"
    ],
    "Availability Zone": [
      "A system needs isolated failure domains with low-latency connectivity inside one Region. Where should replicas be distributed?",
      "A team needs resilience to a local infrastructure failure while keeping both copies in the same Region. Which placement boundary matters?"
    ],
    "Regional resource": [
      "A resource disappears from the console when the operator switches Regions. Which scope best explains the observation?",
      "A deployment script must explicitly select a Region to find a given resource. How is that resource scoped?"
    ],
    "Global service": [
      "A single IAM configuration is visible across Region selections. What scope explains that behavior?",
      "A service's configuration is administered across Regions rather than separately in each. Which service category does that illustrate?"
    ],
    "Service endpoint": [
      "The correct credentials reach the wrong regional API hostname. What should the developer change?",
      "A client must direct signed requests to a particular service API in a specific Region. Which address must it select?"
    ],
    "AZ ID": [
      "Two accounts use different letter names for the same physical zone. Which identifier should planners compare?",
      "A shared deployment must coordinate physical placement across accounts without relying on zone aliases. Which value is stable?"
    ],
    "Edge location": [
      "A CDN response is served from a site near the viewer. Which infrastructure location handled the request?",
      "A user receives popular content without a trip to the origin Region. Which viewer-facing AWS location typically serves it?"
    ],
    "Regional edge cache": [
      "An edge site misses an object, but a larger intermediate cache can avoid an origin fetch. Which layer is that?",
      "Many viewer-facing sites request less popular content. Which CloudFront cache tier consolidates those requests upstream?"
    ],
    "AWS Outposts": [
      "Hardware must reside in a customer's facility and use AWS-managed infrastructure. Which offering fits?",
      "A plant needs local AWS infrastructure because of equipment latency. Which offering installs AWS-managed capacity on premises?"
    ],
    "Local Zones": [
      "A team needs selected AWS resources near a metro area outside its parent Region's main footprint. Which option fits?",
      "Users need single-digit-millisecond access to compute in a supported city, without installing hardware at their own premises. Which deployment fits?"
    ],
    "AWS Wavelength": [
      "An application needs compute at a telecommunications provider's network edge for mobile traffic. Which offering fits?",
      "Which infrastructure option places supported AWS workloads close to devices inside a participating carrier network?"
    ],
    "Customer responsibility": [
      "A vulnerable package remains unpatched inside a self-managed EC2 guest. Which side of shared responsibility owns the fix?",
      "An S3 policy accidentally exposes customer data. Which side of the responsibility model owns the policy correction?"
    ],
    "AWS responsibility": [
      "A physical server hosting EC2 fails. Which side of shared responsibility replaces the hardware?",
      "An auditor asks who maintains access controls at an AWS-operated data center. Which responsibility category applies?"
    ],
    "Managed service": [
      "A team chooses a database offering that delegates routine infrastructure maintenance to AWS. What category is it using?",
      "Which type of offering shifts platform operations to AWS while the customer still manages data access?"
    ],
    "Acceptable Use Policy": [
      "An administrator must verify whether a planned activity is permitted on AWS infrastructure. Which policy governs prohibited uses?",
      "Which AWS policy should compliance review when evaluating misuse of the service itself?"
    ]
  },
  {
    "Root user": [
      "Which identity should be tightly protected for account tasks that explicitly require the account owner's credentials?",
      "A runbook reserves one identity for account-level tasks unavailable to ordinary administrators. Which identity is it?"
    ],
    "MFA": [
      "An attacker has a stolen password. Which control adds a separate proof during sign-in?",
      "Which sign-in requirement can prevent a password alone from authorizing a console session?"
    ],
    "IAM user": [
      "A legacy requirement calls for a distinct long-lived identity inside one AWS account. Which IAM identity type meets it?",
      "An audit finds a named identity created locally in IAM with individual access keys. What type of identity is it?"
    ],
    "IAM group": [
      "Administrators want several IAM users to inherit the same permissions by membership. What should they create?",
      "A help desk changes one policy assignment and all member IAM users receive it. Which container enables this?"
    ],
    "IAM role": [
      "An EC2 workload needs temporary credentials to read a bucket. Which identity should it assume?",
      "A deployment in one account must temporarily acquire permissions in another. Which identity can it assume?"
    ],
    "Federation": [
      "Employees already authenticate with the corporate identity provider. What approach lets AWS rely on that authentication?",
      "A departing employee loses AWS sign-in when access at the external identity provider is removed. Which identity model enables this?"
    ],
    "Least privilege": [
      "A function reads one prefix but can currently delete every bucket. Which principle should guide the policy revision?",
      "Which principle would lead an operator to restrict a job to the exact actions and resources required?"
    ],
    "IAM policy": [
      "An engineer needs to express an allowed action, resource and condition in an IAM document. What is being authored?",
      "A reviewer inspects statements containing Effect, Action and Resource. Which type of permissions document is this?"
    ],
    "Credential report": [
      "Which account-level IAM report helps auditors identify users with old access keys or missing MFA?",
      "Security needs a tabular inventory of IAM user credential age and status. What should it generate?"
    ],
    "Encryption at rest": [
      "A stolen storage device should not expose readable customer data. Which protection addresses that threat?",
      "A requirement covers stored database snapshots while they are sitting in storage. Which encryption category applies?"
    ],
    "Encryption in transit": [
      "A client sends private data across an untrusted network. Which protection should TLS provide?",
      "A secure bucket still receives a plaintext upload over the network. Which protection is missing during the transfer?"
    ],
    "AWS KMS": [
      "A security team must control cryptographic key policies and audit key usage. Which service should manage the keys?",
      "Several AWS services need centrally managed encryption keys with controlled access. Which service should the architect use?"
    ],
    "AWS Artifact": [
      "An auditor wants AWS compliance reports for the provider's controls. Which portal supplies those documents?",
      "A company needs a copy of an AWS assurance report rather than a scan of its own workload. Where should it look?"
    ],
    "Amazon GuardDuty": [
      "A team wants findings from analysis of suspicious account and workload activity. Which threat-detection service fits?",
      "Which service can flag behavior such as suspicious credential use without serving as a web request filter?"
    ],
    "AWS WAF": [
      "A public web application needs rules that block common malicious HTTP requests. Which service applies those rules?",
      "Security wants to filter requests at the application layer before they reach a supported endpoint. Which protection fits?"
    ]
  },
  {
    "Management Console": [
      "An operator must inspect an unfamiliar service interactively without installing tools. Which AWS interface fits?",
      "A runbook describes choosing a Region and navigating service pages in a browser. Which interface does it use?"
    ],
    "Resource Groups": [
      "Operators want a single view of resources sharing an application tag, without modifying those resources. What should they use?",
      "Which feature can assemble related resources from multiple supported services into a logical collection for operations?"
    ],
    "Tag Editor": [
      "Finance finds dozens of resources missing a cost-center tag. Which console tool can correct tags in bulk?",
      "An existing group already identifies affected resources. Which tool changes tag values on multiple supported resources?"
    ],
    "AWS CLI": [
      "A shell job must list resources and filter JSON output using named AWS commands. Which tool fits?",
      "An administrator wants repeatable API operations from a terminal without writing a program in a general-purpose language. What should they install?"
    ],
    "AWS SDK": [
      "A Python application must call AWS APIs and handle paginated results in its own process. Which integration should it use?",
      "A developer needs native language objects and authenticated AWS API calls inside an application. Which toolkit fits?"
    ],
    "CloudWatch metrics": [
      "A team needs a numerical time series of load balancer latency. Which monitoring data should it query?",
      "Which telemetry category supports graphing CPU utilization against request count over a fixed period?"
    ],
    "CloudWatch alarm": [
      "Which feature should trigger a notification only after a latency metric breaches a threshold for several periods?",
      "A team has a CPU utilization graph but requires an automatic state change when the threshold is sustained. What should it configure?"
    ],
    "CloudWatch Logs": [
      "An operator must search exception messages across several application instances. Where should the instances send their log records?",
      "Metrics reveal an error spike. Which service stores the underlying timestamped application messages for investigation?"
    ],
    "CloudWatch dashboard": [
      "A manager wants one screen of latency, errors and capacity from multiple metrics. What should operations build?",
      "Which feature presents several graphs together without creating a new alarm for each graph?"
    ],
    "CloudTrail": [
      "A security group changed yesterday. Which service records the API caller and time of the change?",
      "An auditor knows the current bucket settings but needs to identify the identity that changed them. Which event history is relevant?"
    ],
    "AWS Config": [
      "An auditor needs the timeline of recorded resource configuration and its compliance against rules. Which service fits?",
      "A resource has drifted from an approved configuration. Which service evaluates the recorded state and tracks its history?"
    ],
    "Cost Explorer": [
      "A team wants to compare historical spend by service, filtered to one account. Which analysis tool fits?",
      "A manager wants to explain last month's cost increase by grouping charges by usage type. Which tool supports that exploration?"
    ],
    "Billing Conductor": [
      "A provider wants custom pro forma billing rates for internal customer groups. Which service supports this billing view?",
      "Finance wants to present modeled chargeback rates while the underlying AWS invoice follows normal pricing. Which service fits?"
    ],
    "Control Tower": [
      "A company wants a governed multi-account landing zone with standardized account setup. Which service should it deploy?",
      "New accounts need consistent controls as they are enrolled into an existing organizational landing zone. Which service coordinates that governance?"
    ],
    "License Manager": [
      "A team must track software entitlements and license consumption on eligible resources. Which service should it evaluate?",
      "An auditor asks how the company tracks license usage against purchased limits across deployments. Which tool fits?"
    ]
  },
  {
    "Amazon EC2": [
      "A vendor requires kernel-level configuration and a long-running daemon. Which service offers the necessary guest OS control?",
      "A team accepts OS patching duties in exchange for persistent virtual machines with custom system software. Which service fits?"
    ],
    "AMI": [
      "A fleet boots from an approved OS image containing a preinstalled agent. Which artifact must the image team publish?",
      "Launch settings are correct but new hosts lack the baseline packages. Which boot artifact should be rebuilt?"
    ],
    "Instance type": [
      "The boot image must stay fixed, but a workload needs more memory per vCPU. Which launch choice should change?",
      "A benchmark suggests moving from a general-purpose to a compute-optimized EC2 configuration. What resource specification changes?"
    ],
    "EBS": [
      "An instance is replaced, but its database volume must remain available for attachment in the same AZ. Which storage fits?",
      "An EC2 workload needs persistent block storage and point-in-time snapshots. Which option meets both requirements?"
    ],
    "Instance store": [
      "A job needs fast scratch space and can rebuild all intermediate files after host loss. Which local storage option fits?",
      "The team deliberately uses storage tied to the underlying EC2 host for disposable cache data. Which type is it?"
    ],
    "On-Demand Instances": [
      "A short-lived production job cannot tolerate interruption and has no term commitment. Which purchasing choice fits?",
      "Demand duration is unknown and the team needs ordinary noninterruptible EC2 capacity at standard usage rates. Which option should it use?"
    ],
    "Spot Instances": [
      "A checkpointed batch job can resume elsewhere after AWS reclaims spare capacity. Which purchase option exploits that flexibility?",
      "A queue absorbs delays when workers are interrupted. Which EC2 pricing option can lower cost using spare capacity?"
    ],
    "Reserved Instances": [
      "An established EC2 workload matches a specified configuration for years. Which EC2 reservation-based discount should finance evaluate?",
      "Finance wants an EC2 discount tied to a reservation term and matching instance attributes. Which purchasing model fits?"
    ],
    "Dedicated Host": [
      "Licensing requires visibility into the physical server and socket allocation. Which tenancy option offers that control?",
      "A company must place instances on a particular physical machine to meet licensing terms. What should it allocate?"
    ],
    "Lightsail": [
      "A small team wants a simple VPS bundle with predictable compute, storage and networking allowances. Which service fits?",
      "A developer wants to launch a modest website from a preconfigured blueprint with bundled pricing. Which service should they evaluate?"
    ],
    "Elastic Beanstalk": [
      "A team supplies application code and wants AWS to provision the web environment while retaining access to underlying instances. What fits?",
      "A supported application runtime needs deployment, health tracking and environment management without hand-building the EC2 stack. Which service fits?"
    ],
    "Container image": [
      "A deployment must promote identical application binaries and dependencies from test to production. Which portable artifact packages them?",
      "An orchestrator is ready, but it needs a versioned filesystem and startup command for each task. Which artifact supplies them?"
    ],
    "Amazon ECS": [
      "A team has container images and needs an AWS-native service to schedule and maintain tasks. Which orchestrator fits?",
      "A desired number of container tasks should stay running even when a task exits. Which AWS container orchestration service can manage that service?"
    ],
    "AWS Fargate": [
      "A team already schedules ECS tasks but wants to stop provisioning the EC2 hosts underneath them. What compute option should change?",
      "Container images and ECS task definitions are ready. Which execution option transfers host-capacity management to AWS?"
    ],
    "AWS Lambda": [
      "A short event handler runs after uploads and requires no persistent server process. Which compute service fits?",
      "Bursty events trigger code individually. The team wants automatic execution environments without managing a container service. Which service fits?"
    ]
  },
  {
    "S3 object": [
      "An application retrieves a payload from S3 using its key. What individual storage unit does the key identify?",
      "A photo and its associated metadata must be stored as a single addressable item within an S3 namespace. What is that item?"
    ],
    "S3 bucket": [
      "An engineer needs the S3 container to which ownership, default encryption and versioning settings apply. Which resource is it?",
      "Several object keys must share one top-level S3 policy boundary. Which resource should the owner configure?"
    ],
    "S3 Intelligent-Tiering": [
      "Read frequency changes unpredictably, but engineers want eligible objects to move between access tiers automatically. Which class fits?",
      "A team cannot reliably predict when older objects will become popular again. Which S3 class monitors access patterns and adjusts tiers?"
    ],
    "S3 Standard-IA": [
      "Backups are rarely read, require immediate access, and should remain resilient across AZs. Which infrequent-access class fits?",
      "A team accepts retrieval fees for rarely used objects but cannot wait for an archive restore. Which multi-AZ IA class meets that requirement?"
    ],
    "S3 Glacier Deep Archive": [
      "An archive is rarely restored and tolerates long retrieval delays. Which S3 class prioritizes very low long-term storage cost?",
      "Legal records are retained for years, and an hours-long restore process is acceptable. Which archival class should the architect consider?"
    ],
    "Bucket policy": [
      "An owner wants one resource-based document granting another account access to selected S3 keys. Which mechanism fits?",
      "An S3 owner must deny requests to a bucket when a transport condition is unmet. Which bucket-level access document can express the denial?"
    ],
    "S3 Versioning": [
      "An accidental overwrite must be recoverable under the same S3 key. Which setting must be enabled ahead of time?",
      "A user adds a delete marker to a key. Which S3 feature can preserve earlier revisions for recovery?"
    ],
    "Lifecycle rule": [
      "A team wants objects automatically transitioned after 30 days and expired after a year. Which rule should it configure?",
      "Retention depends on object age and prefix. Which S3 automation can enforce transitions without a scheduled script?"
    ],
    "S3 File Gateway": [
      "An on-premises application writes via a file share, but the backing data should become S3 objects. Which gateway type fits?",
      "A team needs cached local file access through NFS or SMB with an S3-backed object representation. Which gateway fits?"
    ],
    "Volume Gateway": [
      "A legacy application expects iSCSI block volumes with cloud-backed protection. Which Storage Gateway mode fits?",
      "An on-premises server requires a block device rather than a file share or virtual tape library. Which gateway should present it?"
    ],
    "Tape Gateway": [
      "Existing backup software must keep its virtual tape library workflow while moving retention to AWS. Which gateway fits?",
      "Modernization must preserve a backup application's tape-oriented interface. Which Storage Gateway mode satisfies that constraint?"
    ],
    "Snow Family": [
      "The guide describes moving very large datasets offline when the network transfer window is too short. Which device family illustrates this approach?",
      "In the guide's migration comparison, which family transports data on physical appliances rather than relying entirely on network throughput?"
    ],
    "AWS Transfer Family": [
      "Partners must submit files using SFTP, and the application wants those files in S3. Which managed endpoint service fits?",
      "Existing file-transfer clients cannot change protocols. Which service can front S3 with supported transfer protocols?"
    ],
    "Amazon FSx": [
      "Windows applications require a managed file system with native Windows file-sharing features. Which AWS service family fits?",
      "A team needs a purpose-built managed file system such as Lustre, rather than raw block or object storage. Which family offers it?"
    ],
    "Elastic Disaster Recovery": [
      "A recovery plan calls for continuous server replication and launching recovery instances after a failure. Which service fits?",
      "The recovery team must replicate workloads into AWS and conduct recovery drills without rebuilding each server manually. Which service supports this?"
    ]
  },
  {
    "Relational database": [
      "An order system needs joins across customers, invoices and payments with integrity constraints. Which data model fits?",
      "A schema enforces relationships across tables and transactions update several tables atomically. Which database model is illustrated?"
    ],
    "Amazon RDS": [
      "The application requires PostgreSQL compatibility while delegating routine backups and infrastructure administration. Which service fits?",
      "A team needs a managed relational engine and wants AWS to handle common database maintenance tasks. Which service should it choose?"
    ],
    "Read replica": [
      "Reporting traffic saturates an RDS primary. Asynchronous copies and slight lag are acceptable. Which feature targets that workload?",
      "The main objective is scaling read-only queries independently of writes. Which database feature should be added?"
    ],
    "Multi-AZ deployment": [
      "A production RDS instance needs automatic failover across zones. Which deployment choice addresses availability?",
      "An architect wants a synchronously maintained standby in another AZ for a traditional RDS instance. Which option fits?"
    ],
    "Recovery point objective": [
      "A business accepts losing at most five minutes of committed data. Which recovery target captures that limit?",
      "A restore took two hours but only the last minute of changes was missing. Which objective is evaluated using the missing minute?"
    ],
    "DynamoDB": [
      "An application uses key-based access with predictable low latency at scale and needs no relational joins. Which managed NoSQL service fits?",
      "A serverless application stores items identified by partition and optional sort keys. Which database service is designed for that model?"
    ],
    "Query": [
      "A DynamoDB client knows the partition key and needs only a sort-key range. Which read operation is appropriate?",
      "A table's key layout matches the application's lookup pattern. Which operation targets that partition instead of visiting the entire table?"
    ],
    "Scan": [
      "A DynamoDB report must inspect every item without a usable key or index. Which operation incurs that broad read?",
      "A filter returns few matching items, but the operation still reads the full table. Which access pattern explains the cost?"
    ],
    "ElastiCache": [
      "Repeated reads of the same database rows are slowing a site. Which service can provide an in-memory cache ahead of the database?",
      "A cache may be rebuilt from the authoritative database after eviction. Which managed caching service fits that role?"
    ],
    "MemoryDB": [
      "An application needs an in-memory primary database with a durable multi-AZ transaction log. Which service fits?",
      "The team wants Redis-compatible low-latency access but durability for the system of record. Which AWS database was built for that use?"
    ],
    "Redshift": [
      "Analysts run aggregations across a large warehouse of historical sales. Which service targets this analytical workload?",
      "A team needs a managed SQL data warehouse for large scans and joins rather than transactional order entry. Which service fits?"
    ],
    "Kinesis Data Streams": [
      "Sensors continuously produce ordered records, and multiple consumers must process them independently. Which AWS-native streaming service fits?",
      "Analysts need to replay retained records from a partitioned event stream using a native AWS stream API. Which service should they evaluate?"
    ],
    "Amazon MSK": [
      "A company must keep Kafka clients and protocols while delegating cluster infrastructure to AWS. Which service fits?",
      "An existing pipeline relies on Kafka topics and consumer groups. Which managed AWS service minimizes protocol changes?"
    ],
    "Amazon EMR": [
      "A data engineering team needs managed cluster execution for Spark jobs over large datasets. Which service fits?",
      "A pipeline depends on Hadoop ecosystem frameworks and wants AWS to manage cluster setup. Which service should the team use?"
    ],
    "OpenSearch Service": [
      "Operators need indexed full-text search and interactive analysis across log records. Which service fits?",
      "A document-search application requires a managed search index with relevance queries and aggregations. Which service should it evaluate?"
    ]
  },
  {
    "VPC": [
      "A team needs a logically isolated AWS network containing its own address ranges, routes and subnets. What should it create?",
      "An architect wants a regional network boundary that can contain subnets across AZs. Which AWS resource provides it?"
    ],
    "CIDR block": [
      "Two planned networks overlap at 10.0.0.0/16. Which address-allocation specification must be redesigned?",
      "A planner must represent an address prefix and its length before dividing it into subnets. Which notation expresses that range?"
    ],
    "Subnet": [
      "A team needs an address range confined to one AZ inside a larger VPC. Which resource should it create?",
      "A route table must be associated with a network segment where instances receive addresses. Which VPC component is that segment?"
    ],
    "Internet gateway": [
      "A VPC needs a public internet route for instances with public addresses. Which component should the route target?",
      "An instance has a public address and permissive controls, but its VPC lacks the component connecting it directly to the internet. What is missing?"
    ],
    "Security group": [
      "An instance needs stateful allow rules that automatically permit response traffic. Which control fits?",
      "Two instances in one subnet need different inbound permissions without changing subnet-wide rules. Which control should be applied?"
    ],
    "Network ACL": [
      "An operator needs an explicit deny at the subnet boundary and must account for return traffic. Which control fits?",
      "Which VPC control evaluates numbered allow and deny rules and treats inbound and outbound directions independently?"
    ],
    "VPC peering": [
      "Two nonoverlapping VPCs need a direct private connection without transitive routing. Which feature fits?",
      "A small design connects exactly two VPCs privately and explicitly updates both route tables. Which connection type is this?"
    ],
    "Site-to-Site VPN": [
      "A branch needs an encrypted tunnel over its existing internet connection to a VPC. Which hybrid connectivity option fits?",
      "A company needs IPsec connectivity now and accepts variable internet latency. Which service should it configure?"
    ],
    "Direct Connect": [
      "A company wants a dedicated physical network connection into AWS with more consistent network performance. Which option fits?",
      "The network team can arrange cross-connects and does not want its primary path traversing the public internet. Which connectivity service fits?"
    ],
    "Global Accelerator": [
      "A global TCP application needs static anycast IP addresses and routing to healthy regional endpoints. Which service fits?",
      "Clients cannot change destination IPs during a regional failover. Which service can route their traffic across the AWS global network?"
    ],
    "Network Firewall": [
      "A VPC needs managed stateful packet inspection on routed traffic beyond basic security-group rules. Which service fits?",
      "Architects want inspection endpoints for traffic traversing VPC routes and centrally defined firewall rules. Which service provides the data-plane filtering?"
    ],
    "Firewall Manager": [
      "A security team must apply firewall policies consistently across accounts in an organization. Which service coordinates that governance?",
      "New accounts should receive centrally managed protections for supported resources. Which service administers the policies across accounts?"
    ],
    "AWS WAF": [
      "A site needs to match patterns in HTTP request paths and block matching requests. Which service operates at that layer?",
      "A CDN distribution is exposed to unwanted application-layer traffic. Which service attaches a web ACL to the distribution?"
    ],
    "Route 53": [
      "A domain must resolve to healthy endpoints using DNS routing policies. Which service should host the records?",
      "Users reach a new endpoint after a DNS policy change. Which AWS service manages authoritative answers for the hosted zone?"
    ],
    "CloudFront": [
      "An origin is overloaded by repeated downloads of the same content around the world. Which service caches it near viewers?",
      "The application needs edge caching for HTTP assets rather than only optimized network routing. Which service meets the requirement?"
    ]
  },
  {
    "Imperative automation": [
      "A deployment script explicitly creates a network, waits, creates a subnet and then launches a host. Which automation style is this?",
      "After a partial failure an operator must decide which procedural steps to rerun. Which approach expresses infrastructure as ordered instructions?"
    ],
    "Declarative automation": [
      "A team specifies the target configuration and lets a provisioning engine plan changes. Which automation style fits?",
      "Two deployments start from different states but use the same desired-state description. Which approach lets the engine resolve the necessary operations?"
    ],
    "CloudFormation template": [
      "A review board wants a versioned file describing resources, parameters and outputs before provisioning begins. Which artifact should it review?",
      "An engineer needs the reusable infrastructure definition that can be instantiated repeatedly with different parameter values. Which artifact fits?"
    ],
    "CloudFormation stack": [
      "A template was deployed independently for development and production. What is each managed collection of deployed resources called?",
      "An operator needs to update or delete related resources as one CloudFormation deployment. Which entity should they target?"
    ],
    "CodeCommit": [
      "In the guide's AWS developer toolchain, which service stores Git repositories and commit history?",
      "A team is mapping the guide's delivery pipeline. Which AWS service represents the version-controlled source repository?"
    ],
    "CodeBuild": [
      "Code compiles locally but the team needs repeatable managed builds and test execution from a build specification. Which service fits?",
      "A pipeline stage must turn source into tested artifacts using a temporary build environment. Which service should run the job?"
    ],
    "CodeDeploy": [
      "A tested application revision must roll out across a deployment group with controlled traffic shifts. Which service handles delivery?",
      "Builds already succeed. Which service should manage the deployment of approved revisions to supported compute targets?"
    ],
    "CodePipeline": [
      "A release requires a sequence of source, build, approval and deployment stages. Which service coordinates their progression?",
      "A manual approval must block production delivery while preserving prior build artifacts. Which service orchestrates the full release flow?"
    ],
    "CodeArtifact": [
      "A team needs an authenticated repository for reusable software packages and dependencies. Which service fits?",
      "Multiple build jobs must fetch approved library versions from one managed package repository. Which service should provide it?"
    ],
    "Launch template": [
      "A scaling fleet must reproducibly launch EC2 instances with a given image, size and network settings. Which versioned definition fits?",
      "A new instance should inherit the same configuration as its peers without copying a running host. Which launch artifact should the group reference?"
    ],
    "Auto Scaling group": [
      "A fleet must maintain a minimum of healthy EC2 instances and replace unhealthy members. Which resource maintains membership?",
      "A host fails overnight. Which component launches its replacement to restore the desired instance count?"
    ],
    "Target tracking": [
      "A policy should adjust fleet capacity to keep average CPU near a specified utilization. Which scaling strategy fits?",
      "Load is unpredictable and proportional to a metric. Which policy lets the operator specify a desired metric value rather than individual scaling steps?"
    ],
    "Scheduled scaling": [
      "Workers must be ready before a predictable weekday surge, even if current CPU is low. Which approach should pre-position capacity?",
      "A business knows precisely when a batch window begins. Which scaling policy can change desired capacity at a specified time?"
    ],
    "Systems Manager": [
      "An operator needs a managed way to run commands and apply patches across a fleet of managed nodes. Which service fits?",
      "A fleet spans EC2 and supported on-premises nodes. Which service can centralize operational tasks such as inventory and patching?"
    ],
    "OpsWorks": [
      "The guide describes managing server configurations with Chef or Puppet through a historical AWS offering. Which offering is being referenced?",
      "While translating a legacy architecture in the study guide, you find stacks configured with Chef recipes. Which historical service does that identify?"
    ]
  },
  {
    "Reliability": [
      "A team tests recovery from a failed AZ and measures whether the service continues fulfilling its purpose. Which pillar guides that exercise?",
      "An application performs well when healthy but cannot recover from dependency failure. Which pillar should lead the redesign?"
    ],
    "Performance efficiency": [
      "Benchmark results show a different instance family delivers the required latency with fewer resources. Which pillar focuses on matching technology to workload needs?",
      "An architect compares compute and storage options against measured response-time requirements. Which pillar frames this selection?"
    ],
    "Security": [
      "A design review examines data classification, identity controls and incident response. Which pillar owns these concerns?",
      "The system meets its uptime goal, but an audit finds broad access to confidential records. Which pillar guides the corrective work?"
    ],
    "Cost optimization": [
      "A team evaluates unit cost per transaction and removes unused capacity while meeting the same service goals. Which pillar is primary?",
      "Two designs meet identical requirements. Which pillar explicitly guides eliminating unnecessary spending when choosing between them?"
    ],
    "Operational excellence": [
      "A team improves its runbooks, instruments deployments and learns from incident reviews. Which pillar is it strengthening?",
      "Frequent releases fail because procedures are inconsistent. Which pillar guides repeatable operations, observability and continuous improvement?"
    ],
    "Sustainability": [
      "An architect reduces idle resources to lower the environmental impact of serving each request. Which pillar is the explicit goal?",
      "The team measures resource consumption and prefers designs that minimize environmental impact at equivalent business output. Which pillar fits?"
    ],
    "Well-Architected Tool": [
      "An architecture team wants a structured review of risks and improvements against the AWS pillars. Which tool records that assessment?",
      "A team wants to revisit previously identified workload risks after a redesign. Which AWS tool maintains a workload review against pillar questions?"
    ],
    "Application Load Balancer": [
      "Requests to /images and /orders must reach different healthy target groups at the HTTP layer. Which load balancer fits?",
      "HTTPS traffic for two hostnames reaches a single endpoint. Which service can route by host header to separate backends?"
    ],
    "Auto Scaling group": [
      "A stateless web tier needs additional healthy EC2 instances under load and replacements on failure. Which component controls fleet size?",
      "Load balancing distributes existing traffic, but an undersized fleet cannot serve peak demand. Which component changes its desired capacity?"
    ],
    "S3 static hosting": [
      "A website contains only HTML, CSS and images and needs an object-backed website endpoint. Which hosting capability fits?",
      "A team can publish generated pages without a server-side runtime. Which S3 feature serves them as a website?"
    ],
    "Amazon Comprehend": [
      "Customer reviews already exist as text. Which service can identify sentiment and key phrases without first transcribing audio?",
      "An analyst needs entities and sentiment from a collection of written support tickets. Which language-analysis service fits?"
    ],
    "Amazon Lex": [
      "A booking application needs conversational intent recognition and slot collection. Which service should handle the dialogue?",
      "A user says a destination and date. Which service can interpret the intent and prompt for a missing booking detail?"
    ],
    "Amazon Rekognition": [
      "An application must identify objects and labels in uploaded photographs. Which service analyzes the visual content?",
      "A media workflow needs image and video analysis for recognizable scenes and objects. Which service fits?"
    ],
    "Amazon Textract": [
      "A scanned invoice contains a table of quantities and prices. Which service extracts the document's structured fields?",
      "The input is an image of a form and the desired output includes key-value pairs and tables. Which service fits better than general image labeling?"
    ],
    "Amazon Transcribe": [
      "Call recordings must become searchable text before sentiment analysis. Which service performs the first conversion?",
      "A team has spoken interviews and needs time-aligned text output for downstream analysis. Which service should process the audio?"
    ]
  },
  {
    "AWS Activate": [
      "A startup wants to offset eligible early AWS costs and obtain startup-specific resources. Which program should it investigate?",
      "A founder needs the AWS program intended for qualifying startups seeking credits and guidance. Which program fits?"
    ],
    "Amazon EventBridge": [
      "An order event should trigger different targets depending on attributes in its payload. Which service routes matching events?",
      "Several independent applications publish events. Which service applies routing rules without each producer knowing every destination?"
    ],
    "AppStream 2.0": [
      "Contractors need one Windows application streamed from AWS while their local devices retain no installed copy. Which service described in the guide fits?",
      "A team wants to deliver an application session rather than a persistent personal desktop. Which book-era service name matches that requirement?"
    ],
    "Amazon Athena": [
      "Analysts need occasional SQL queries over files already in S3 with no database cluster to provision. Which service fits?",
      "An analyst wants to query partitioned data in an S3 lake in place using SQL. Which serverless query engine fits?"
    ],
    "AWS Amplify": [
      "Frontend developers want a managed workflow to build, deploy and host their web app from source. Which service fits?",
      "A small frontend team needs integrated hosting and full-stack application tooling. Which AWS development platform should it evaluate?"
    ],
    "AWS AppSync": [
      "A mobile client needs a managed GraphQL API that resolves data from several backends. Which service fits?",
      "The client queries a GraphQL schema and subscribes to real-time updates. Which AWS service manages that API layer?"
    ],
    "AWS Batch": [
      "Simulation jobs can queue until suitable compute is available. Which service schedules containerized batch jobs?",
      "A team submits thousands of independent compute jobs with differing resource requirements. Which service manages queues and compute environments?"
    ],
    "AWS CloudShell": [
      "A user needs an authenticated AWS command-line shell from a browser without managing a workstation installation. Which service fits?",
      "A temporary workstation has no CLI installed. Which AWS service offers a browser terminal with AWS tools?"
    ],
    "AWS Device Farm": [
      "A mobile defect occurs only on a particular real device. Which service supplies hosted physical devices for testing?",
      "A team needs to run the same mobile test suite across real device models without maintaining its own device lab. Which service fits?"
    ],
    "AWS Step Functions": [
      "A serverless workflow must wait, branch, retry and retain execution history across multiple tasks. Which service coordinates it?",
      "Several functions work individually, but a business process needs durable state and error handling between them. Which service fits?"
    ],
    "AWS Backup": [
      "An organization wants centrally defined backup schedules and retention across supported AWS services. Which service fits?",
      "Auditors need evidence that backup plans apply consistently across supported resources. Which service manages those plans?"
    ],
    "Amazon Cognito": [
      "A public application needs customer registration, sign-in and tokens, independent of employee IAM users. Which service fits?",
      "Developers want a managed user directory for customers who sign in to a mobile app. Which service should they evaluate?"
    ],
    "Amazon Connect": [
      "A service desk needs a cloud contact center with call routing and agent workflows. Which service fits?",
      "Incoming callers must enter queues and reach the right support agents. Which AWS service provides the contact-center platform?"
    ],
    "AWS DMS": [
      "A migration must copy an initial database and capture ongoing changes until cutover. Which service fits?",
      "Source writes continue during a database migration. Which service can replicate those changes to shorten the cutover window?"
    ],
    "Amazon EFS": [
      "Linux workers in multiple AZs need concurrent access to one managed NFS file system. What should they mount?",
      "A container fleet needs shared POSIX files whose capacity grows without provisioning individual block volumes. Which file service fits?"
    ],
    "Amazon EMR": [
      "A pipeline depends on distributed Spark processing rather than a single SQL query over S3. Which managed framework service fits?",
      "A team wants managed big-data platforms that run frameworks such as Hadoop and Spark. Which service fits?"
    ],
    "AWS Glue": [
      "A lake needs a central metadata catalog and managed ETL jobs to prepare datasets. Which service supplies both?",
      "A crawler must discover schemas before transformation jobs process raw files. Which integration service fits?"
    ],
    "Amazon Inspector": [
      "Which service identifies software vulnerability findings in supported AWS compute workloads?",
      "A security engineer needs findings about vulnerable packages in supported instances and container images. Which service fits?"
    ],
    "AWS IoT Core": [
      "Sensors need a managed endpoint for authenticated message exchange with cloud applications. Which service should receive telemetry?",
      "A fleet uses MQTT to publish telemetry to AWS. Which service manages the device connection and messaging layer?"
    ],
    "AWS IoT Greengrass": [
      "A factory must process events on local gateways during periods of disconnected operation. Which edge software fits?",
      "A device gateway needs local execution of components even when it temporarily loses cloud connectivity. Which service fits?"
    ],
    "AWS IQ": [
      "In the guide's historical example, which marketplace connected customers with independent AWS experts for project work?",
      "A historical case study describes contracting third-party AWS experts through an AWS-operated matching service. What was it called?"
    ],
    "Amazon Kinesis": [
      "An application needs a family of services for streaming records rather than a queue consumed once by one worker. Which family fits?",
      "Multiple downstream analytics consumers need continuous event ingestion. Which streaming service family does the appendix associate with this use?"
    ],
    "Amazon Macie": [
      "Security suspects that S3 buckets contain personal information. Which service discovers and classifies sensitive data?",
      "A company needs visibility into potentially sensitive content stored in S3 objects. Which service analyzes that data?"
    ],
    "AWS Managed Services": [
      "A customer wants AWS assistance operating its cloud environment as an ongoing service. Which offering fits?",
      "A company wants operational support for managing its AWS infrastructure beyond purchasing consulting hours for one project. Which offering should it evaluate?"
    ],
    "Amazon Neptune": [
      "Fraud detection depends on traversing relationships among accounts, devices and payments. Which managed graph database fits?",
      "Queries repeatedly follow connected entities several hops deep. Which database service is designed for graph traversal?"
    ],
    "Amazon SQS": [
      "A producer must submit work even when consumers are down, and workers should poll for individual jobs. Which service buffers them?",
      "Workers should delete a message after processing it and retry after visibility timeout if they fail. Which managed queue fits?"
    ],
    "Amazon WorkDocs": [
      "In the guide's historical portfolio, which service offered managed document sharing and collaboration for employees?",
      "A legacy architecture cites an AWS enterprise document collaboration product. Which book-era product matches that role?"
    ],
    "Amazon WorkSpaces": [
      "Remote employees need complete hosted desktops with their own sessions rather than a single streamed app. Which service fits?",
      "A contractor should sign in to a cloud-hosted desktop environment from a thin client. Which virtual desktop service fits?"
    ],
    "AWS X-Ray": [
      "An intermittent delay spans several services. Which tool links request segments into an end-to-end trace?",
      "Logs show individual calls, but the team needs the path and timing of one request across dependencies. Which tracing service fits?"
    ]
  }
];

// Alternate final prompts follow the five answer targets for each chapter.
const finalScenarios = [
  [
    "A retailer doubles its fleet for a launch. After the queues drain, which property should bring capacity and spending back down with demand?",
    "A packaged application requires control of system libraries and guest patches. Which service model leaves those decisions with the customer?",
    "A business measures success by whether checkout remains usable after a server fails. Which design property is it evaluating?",
    "A training department wants a finished learning application administered by the vendor. Which cloud model should procurement request?",
    "A workload cannot split its state across hosts. What scaling strategy can still increase the memory available to it?"
  ],
  [
    "Two proposed designs differ in storage class and monthly traffic. Which tool compares projected charges before either is deployed?",
    "The payer wants an email when projected spend reaches a specified share of its quarterly allocation. Which service should send it?",
    "A business separates production and development accounts but wants their eligible charges aggregated for payment. Which billing feature applies?",
    "Finance knows total spend rose and wants to isolate the change by service and linked account. Which tool should the analyst open?",
    "A young company needs a startup-focused AWS program for credits and technical guidance. Which offering should it investigate?"
  ],
  [
    "An incident runbook cites an API option that may have changed. Where should the owner confirm the supported request format?",
    "Leadership needs specialists to help execute a time-bound modernization engagement. Which AWS organization should it approach?",
    "Which AWS service can surface account-specific recommendations about idle resources and gaps in fault tolerance?",
    "A case was opened for a minor error that now blocks all production orders. Which case setting should be changed to reflect business impact?",
    "A procurement team must validate coverage hours and available support channels before renewing. Which reference is appropriate?"
  ],
  [
    "A backup already spans two AZs, but the business wants isolation from a geographic service disruption. Which larger boundary must a recovery design address?",
    "Two replicas may stay in the same Region but need independent infrastructure failure domains. What placement unit should differ?",
    "A factory needs supported AWS services on AWS-managed equipment at its own site. Which deployment option should it select?",
    "Two accounts report different AZ letter mappings. What should engineers compare to verify physical zone alignment?",
    "A signed request goes to the wrong geographic service address even though its payload is valid. Which API client setting selects the destination?"
  ],
  [
    "A deployment pipeline in another account needs temporary access without storing a second set of permanent keys. Which IAM identity can it assume?",
    "A job that reads one table has administrator permissions. Which principle tells the team how far to narrow its policy?",
    "An auditor accepts provider-issued compliance documents and asks for the AWS portal that distributes them. Which service should the team use?",
    "Stored data is encrypted, but packet captures reveal readable content between services. Which protection must be added?",
    "A company wants employees to authenticate using its existing identity provider before receiving AWS sessions. Which identity approach fits?"
  ],
  [
    "The network team knows when a rule disappeared and now needs the principal that issued the deletion API call. Which service holds that evidence?",
    "An auditor wants recorded resource settings as they existed before and after a change. Which service provides that configuration history?",
    "A shift lead needs one operational screen comparing latency, queue depth and error rate across services. Which CloudWatch feature fits?",
    "An application must enumerate AWS resources and handle API results inside its Java process. Which interface should the developers integrate?",
    "A trace must connect one slow customer request to the downstream service that delayed it. Which service provides that view?"
  ],
  [
    "A rendering job needs local temporary space. Outputs go to durable storage and a failed worker can regenerate intermediates. What EC2 storage best fits scratch files?",
    "A batch fleet checkpoints work to S3 and tolerates interruptions. Which purchasing option can monetize that flexibility through lower prices?",
    "A security-approved boot configuration needs to include the OS and installed agents across many EC2 launches. Which image artifact should be versioned?",
    "Developers have an ECS service but no capacity to operate container hosts. Which compute option removes that operational task?",
    "A web team wants managed deployment and health monitoring on a supported platform while retaining access to underlying resources. Which service fits?"
  ],
  [
    "An automated writer may overwrite a key with corrupt data. What S3 feature lets operators retrieve the previous stored revision?",
    "Which S3 configuration applies age-based transitions to a subset of objects without changing the upload application?",
    "A supplier cannot replace its SFTP client, but the business wants deliveries stored in S3. Which managed service can bridge that requirement?",
    "A backup application expects a tape library and cannot be rewritten. Which hybrid gateway presents a compatible interface?",
    "A Linux fleet writes shared files across several AZs and requires NFS semantics rather than object keys. Which service should it mount?"
  ],
  [
    "A production database is slowed by read-only dashboards, and occasional replica lag is acceptable. Which feature diverts that traffic?",
    "A disaster recovery drill lost six minutes of data. Which business objective determines whether that loss is acceptable?",
    "Analysts need a managed warehouse for large aggregations across sales history instead of a transactional database. Which service fits?",
    "A DynamoDB application supplies a partition key and restricts results by sort key. Which operation avoids a table-wide read?",
    "A company must keep its database writable during migration and replicate changes until traffic switches. Which service fits?"
  ],
  [
    "A subnet must explicitly reject one address range before evaluating a broader allow rule. Which network control supports that design?",
    "A domain owner needs authoritative DNS records and health-based routing, without caching the application content. Which AWS service fits?",
    "A private facility needs a dedicated network path into AWS and is prepared to arrange a physical connection. Which service meets that constraint?",
    "Viewers repeatedly download identical objects from distant locations. Which edge service can serve cached copies and reduce origin requests?",
    "A web tier must accept traffic from a permitted source and allow return packets for established connections automatically. Which stateful VPC control fits?"
  ],
  [
    "An engineer wants a peer-reviewed document that describes resources before they are deployed into any account. Which CloudFormation artifact should be reviewed?",
    "A software release should pause for approval after tests and then invoke deployment automatically. Which service sequences those stages?",
    "A scaling policy should keep average requests per target near a chosen setpoint as demand varies. Which policy type fits?",
    "A launch definition exists but failed EC2 workers are never replaced. Which fleet component maintains the desired healthy instance count?",
    "An order workflow needs branching, waits and compensating steps with an execution history. Which service should coordinate the tasks?"
  ],
  [
    "An application meets its latency goal but fails during dependency outages. Which architectural pillar should drive recovery testing?",
    "A service exposes two HTTP APIs on one hostname and routes to different pools based on URL path. Which load balancer fits?",
    "A loan application contains scanned forms with labeled fields. Which service can extract those relationships into structured results?",
    "Customer calls must be turned into text before downstream language analysis. Which service performs the audio conversion?",
    "A team uses incident reviews to improve deployment procedures and operational visibility. Which architectural pillar is it applying?"
  ]
];
