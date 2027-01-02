// AWS Cloud Practitioner study guide, used by AwsStudy.jsx and the Index page.
// Each note: { title, a, table?, tip? }. In `a`, every line is its own point.
// table: rows of text with cells split by " | "; the first row is the heading.
// Titles must be unique: highlights are saved by title.

export const sections = [
  {
    topic: 'Cloud concepts',
    notes: [
      {
        title: 'Six advantages of cloud computing',
        a: 'Trade fixed expense for variable expense: pay for what you use, do not buy hardware first.\nMassive economies of scale: AWS is huge, so prices are lower.\nStop guessing capacity: scale up or down when you need to.\nIncrease speed and agility: get resources in minutes.\nStop spending money on running data centers.\nGo global in minutes: deploy to many Regions.',
        tip: '"Usage of many customers together gives lower prices" always means economies of scale.',
      },
      {
        title: 'Regions, Availability Zones and edge locations',
        table: 'Term | What it is | Use it for\nRegion | A group of Availability Zones in one area of the world | Being near users, data laws, disaster recovery\nAvailability Zone | One or more data centers in one location, with own power and network | High availability in a Region\nEdge location | A small site close to users | CloudFront, Route 53, Global Accelerator',
        a: 'Use two or more Availability Zones for high availability.\nUse two or more Regions if the app must survive a problem in a whole Region.',
        tip: 'More zones or Regions means availability, not security or agility.',
      },
      {
        title: 'Well-Architected Framework: the six pillars',
        table: 'Pillar | Key words\nOperational Excellence | Run, monitor, automate, improve\nSecurity | Protect data, permissions, detect events\nReliability | Recover from failure, meet demand\nPerformance Efficiency | Right resource type and size\nCost Optimization | Avoid costs you do not need\nSustainability | Lower the effect on the environment',
        a: 'The pillars help you check whether a design is good.',
        tip: '"Right type and size for the workload" is Performance Efficiency. "Avoid unneeded spending" is Cost Optimization.',
      },
      {
        title: 'Cloud Adoption Framework (CAF)',
        a: 'CAF is a guide for moving a company to the cloud.\nIt has six perspectives: Business, People, Governance, Platform, Security and Operations.\nTechnology, Process, Organization and Product are transformation domains, not perspectives.\nThe four phases are Envision (link to business goals), Align (find gaps), Launch (run pilots) and Scale (grow).\nStrategy management is in Business. Performance and capacity management is in Operations.\nThe Platform perspective is for the CTO, architects and engineers.',
        tip: 'If an option says Process or Product, it is not a perspective.',
      },
      {
        title: 'Loose coupling',
        a: 'Build small parts that do not depend directly on each other.\nPut a queue (SQS) or a topic (SNS) between them.\nIf one part is slow or fails, the other parts continue.\nAvoid one large monolithic app and long chains of synchronous calls.',
      },
      {
        title: 'Disaster recovery strategies',
        table: 'Strategy | What runs in the second Region | Recovery time | Cost\nBackup and restore | Only backups | Hours | $\nPilot light | Live data, servers off | Tens of minutes | $$\nWarm standby | Small working copy | Minutes | $$$\nMulti-site active-active | Full copy serving users | Almost zero | $$$$',
        a: 'RTO (recovery time objective) is how long you can be down.\nRPO (recovery point objective) is how much data you can lose, measured in time.\nLower RTO and RPO cost more.',
        tip: '"Can run on fewer servers for a while" means warm standby.',
      },
      {
        title: 'IaaS, PaaS and SaaS',
        table: 'Type | You manage | Example\nIaaS | OS, apps and data | Amazon EC2\nPaaS | Apps and data | Elastic Beanstalk\nSaaS | Only how you use it | Gmail, Amazon Rekognition',
        a: 'With IaaS you have the most control and the most work. With SaaS you have the least.',
        tip: '"Only wants to manage the app" means PaaS. "Finished product" means SaaS.',
      },
      {
        title: 'Cloud, hybrid and on-premises',
        table: 'Model | Where it runs\nCloud | Everything in AWS\nHybrid | Some in AWS, some in your own data center\nOn-premises (private cloud) | Everything in your own data center',
        a: 'Companies choose hybrid when some data must stay in their own building, or while they are still moving.',
      },
      {
        title: 'Migration strategies (the seven Rs)',
        table: 'Strategy | Meaning\nRehost | Move as it is ("lift and shift")\nReplatform | Small change, such as MySQL to RDS\nRefactor | Redesign the app for the cloud\nRepurchase | Change to another product, often SaaS\nRelocate | Move whole virtual machines without changes\nRetain | Leave it where it is for now\nRetire | Turn it off',
        a: 'Rehost is the fastest way to move. Refactor takes the longest.',
        tip: '"No code changes, as fast as possible" means rehost. "Managed database, same app" means replatform.',
      },
      {
        title: 'Scaling words: up, out, elasticity, agility',
        table: 'Word | Meaning\nScale up (vertical) | One bigger server: more CPU and RAM\nScale out (horizontal) | More servers\nScale in | Fewer servers\nElasticity | Grow and shrink with demand\nAgility | Get resources fast and try ideas quickly\nHigh availability | Keep working when one part fails\nDurability | Data is not lost',
        a: 'Scaling up does not give fault tolerance, because you still have one server.',
      },
      {
        title: 'Local Zones, Wavelength and Outposts',
        table: 'Option | Where it is | Use it for\nLocal Zones | Near large cities | Games and video with low delay\nWavelength | Inside 5G mobile networks | Apps on phones and mobile devices\nOutposts | In your own building | Low delay or data that must stay on-site',
        a: 'All three bring AWS compute and storage closer to where you need low delay.',
        tip: '5G means Wavelength. Own data center means Outposts. Large city means Local Zones.',
      },
      {
        title: 'Global or regional service?',
        table: 'Scope | Services\nGlobal | IAM, CloudFront, Route 53, Organizations\nRegional | EC2, S3, RDS, Lambda, VPC, EFS, Rekognition\nOne zone | Subnet, EBS volume, EC2 instance',
        a: 'S3 bucket names are global, but each bucket is in one Region.\nCloudWatch keeps billing metrics only in us-east-1 (N. Virginia).\nChoose a Region by data laws, distance to users, price and available services.',
      },
      {
        title: 'Who can help you? People and resources',
        table: 'Need | Ask or open\nAttack coming from AWS addresses | AWS abuse team (Trust & Safety)\nA project or migration done by experts | AWS Professional Services or a consulting partner\nAnswers to common questions | Knowledge Center on AWS re:Post\nExample designs | AWS Architecture Center\nReady deployments | AWS Partner Solutions\nReview of your workload with questions | AWS Well-Architected Tool\nBilling or technical case | AWS Support',
        a: 'The Acceptable Use Policy says what you must not do on AWS.',
      },
      {
        title: 'Cloud economics: costs, licences, rightsizing, automation',
        table: 'Word | Meaning\nFixed cost | You pay the same even if you use nothing, such as your own servers\nVariable cost | You pay only for what you use\nBYOL (Bring Your Own License) | You use a licence that you already own\nLicence included | The licence price is part of the AWS price',
        a: 'On-premises costs also include power, cooling, space, hardware replacement and staff.\nRightsizing means choosing the cheapest size that still does the job. Do it before you move and again later.\nAutomation saves time, avoids human mistakes and gives the same result each time.\nLicense Manager helps you follow the rules of the licences you own.',
        tip: 'Old licence tied to sockets or cores means BYOL on a Dedicated Host.',
      },
      {
        title: 'CAF business benefits',
        a: 'AWS says that the Cloud Adoption Framework helps a company get four results:\nLower business risk: better reliability, performance and security.\nBetter ESG performance (environment, social, governance).\nMore revenue: new products and new customers.\nBetter operational efficiency: lower running costs and more productive staff.',
        tip: 'Perspectives are the six views of CAF. These four are its benefits.',
      },
      {
        title: 'Why more zones and more Regions?',
        table: 'Goal | Use\nSurvive a problem in one data center | Several Availability Zones\nDisaster recovery for a whole Region | Several Regions\nLow delay for users in other countries | Several Regions or edge locations\nData must stay in one country | A Region in that country',
        a: 'Availability Zones do not share a single point of failure. Each has its own power, cooling and network.\nData sovereignty means that data must stay in a certain country.\nBusiness continuity means that the company can keep working after a disaster.',
      },
      {
        title: 'The real exam in numbers',
        table: 'Part | Share of the score\nCloud Concepts | 24%\nSecurity and Compliance | 30%\nCloud Technology and Services | 34%\nBilling, Pricing and Support | 12%',
        a: 'There are 65 questions: 50 count for your score and 15 do not, but you cannot see which.\nThe score goes from 100 to 1,000. You need 700 to pass.\nA wrong answer costs nothing extra, so never leave a question empty.\nThese services are in many practice tests, but the official guide lists them as out of scope: CodeDeploy, CodeArtifact, CodeGuru, Device Farm, Personalize, Transfer Family, Wavelength and FSx for Lustre.',
        tip: 'Study the first three parts most. They are 88% of the score.',
      },
    ],
  },
  {
    topic: 'Security and compliance',
    notes: [
      {
        title: 'Shared responsibility model',
        table: 'AWS: security OF the cloud | You: security IN the cloud\nBuildings, power, hardware | Your data and its encryption\nNetwork infrastructure | IAM users, roles and MFA\nHost software and managed services | Guest OS patches on EC2\nDisposal of old disks | Security groups and firewall rules',
        a: 'The more managed the service is, the less you do. On EC2 you patch the OS. On Lambda AWS does it.',
        tip: 'If you can change it in the console, it is usually your responsibility.',
      },
      {
        title: 'IAM and the root user',
        a: 'Turn on MFA for the root user and do not create root access keys.\nUse a separate admin identity for daily work.\nGive only the permissions that are needed (least privilege).\nUse an IAM role, not access keys, when EC2 or Lambda calls another service.\nThe credential report lists all users with their password, key and MFA status.',
        tip: '"EC2 needs access to DynamoDB or S3" means IAM role.',
      },
      {
        title: 'MFA options',
        table: 'Option | How it works\nPasskey or FIDO security key | Plug in the USB key and touch it\nVirtual MFA app | A phone app shows a six-digit code\nHardware token | A small device shows a six-digit code',
        a: 'MFA means a password plus a second proof.\nSMS codes are an old option that AWS no longer offers for IAM users.',
      },
      {
        title: 'Security services: which one does what?',
        table: 'Service | Job\nAWS WAF | Blocks bad web requests (layer 7), such as SQL injection\nShield Standard | Free basic DDoS protection for everyone\nShield Advanced | Paid DDoS protection with a response team\nAmazon Inspector | Finds vulnerabilities in EC2, containers and Lambda\nAmazon GuardDuty | Detects threats and strange activity\nAmazon Macie | Finds personal data in S3\nAWS Artifact | Compliance reports, such as PCI and SOC\nAWS KMS | Manages encryption keys\nSecrets Manager | Stores and rotates passwords\nAmazon Cognito | Sign-in for users of your app',
        a: 'WAF protects CloudFront, Application Load Balancer and API Gateway.\nShield Advanced protects EC2, load balancers, CloudFront, Route 53 and Global Accelerator.',
        tip: 'Compliance report means Artifact. Vulnerability means Inspector. SQL injection means WAF.',
      },
      {
        title: 'Monitoring and audit: CloudWatch, CloudTrail, Config, Trusted Advisor',
        table: 'Service | Question it answers\nCloudWatch | How is it performing? (metrics, logs, alarms)\nCloudTrail | Who did what, and when? (API calls)\nAWS Config | How did the settings change? Do they follow the rules?\nTrusted Advisor | What should I improve? (cost, security, performance, limits)\nHealth Dashboard | Is an AWS problem affecting me?',
        a: 'For an alert when root signs in: CloudWatch or EventBridge notices it, and SNS sends the message.\nTrusted Advisor warns about public S3 buckets, open ports, no MFA on root and CloudTrail turned off.',
      },
      {
        title: 'Keeping S3 data private',
        a: 'S3 Block Public Access overrides policies and ACLs that would make data public.\nYou can turn it on for one bucket or for the whole account.\nNew buckets are private by default, and new objects are encrypted by default.',
      },
      {
        title: 'More security and identity services',
        table: 'Service | Job\nSTS | Gives temporary credentials\nIAM Identity Center | One sign-in for many AWS accounts (old name: AWS SSO)\nCloudHSM | Your own hardware for encryption keys\nSecurity Hub | Collects findings in one place\nAmazon Detective | Helps you study a finding (CloudTrail, VPC Flow Logs, GuardDuty)\nControl Tower | Sets up many accounts with guardrails\nFirewall Manager | Manages firewall rules for many accounts',
        a: 'Security Hub joins findings. Detective explains them. GuardDuty creates them.',
        tip: 'Users of your app: Cognito. Your employees: IAM Identity Center.',
      },
      {
        title: 'KMS keys: who owns what?',
        table: 'Key type | Who controls it\nCustomer managed key | You create it and set the rules\nAWS managed key | AWS creates it in your account for a service\nAWS owned key | AWS owns it; you do not see it',
        a: 'Client-side encryption: your app encrypts data before it sends it.\nServer-side encryption: AWS encrypts data after it arrives.',
        tip: '"Own control of the key" means customer managed key. "Own hardware" means CloudHSM.',
      },
      {
        title: 'What is encrypted by default?',
        table: 'Encrypted by default | You choose it\nS3 objects, Glacier included | EBS volumes\nCloudTrail log files | EFS file systems\nStorage Gateway data | RDS databases',
        a: 'You can turn on EBS encryption by default for each Region.\nTraffic between Availability Zones is always encrypted by AWS.',
      },
      {
        title: 'Security group or network ACL?',
        table: 'Point | Security group | Network ACL\nProtects | One instance | The whole subnet\nRules | Allow only | Allow and deny\nReply traffic | Allowed automatically (stateful) | Needs its own rule (stateless)\nOrder | All rules together | Lowest number first',
        a: 'To block one IP address you need a network ACL, because a security group cannot deny.',
      },
      {
        title: 'IAM parts and access keys',
        table: 'Part | Meaning\nUser | One person or app, can have access keys\nGroup | Several users with the same permissions\nRole | Temporary permissions for a service or person\nPolicy | JSON document with permissions',
        a: 'A policy statement needs Effect and Action, and an identity policy also needs Resource. Sid and Condition are optional.\nAccess advisor shows which services a user last used. The credential report shows passwords, keys and MFA.\nYou can do penetration tests on many of your own AWS services without asking first.',
      },
      {
        title: 'CloudTrail events',
        a: 'Management events are actions on resources, such as creating a server. They are logged by default.\nData events are actions on data, such as reading an S3 object. You turn them on and pay for them.\nInsights events report unusual numbers of API calls. You turn them on and pay for them.',
      },
      {
        title: 'How responsibility changes with the service',
        table: 'Task | EC2 | RDS | Lambda\nHardware and building | AWS | AWS | AWS\nPatch the operating system | You | AWS | AWS\nPatch the database software or runtime | You | AWS | AWS\nYour code and data | You | You | You\nWho has access | You | You | You',
        a: 'Some controls are shared. Both sides do their own part: patch management, configuration management, and awareness and training.\nExample: AWS patches the host, and you patch the guest OS on EC2.\nYour data and who can access it are always your job.',
        tip: '"Shared control" means patching, configuration or training.',
      },
      {
        title: 'Encryption at rest and in transit',
        table: 'Type | Protects | Tools\nAt rest | Data that is stored on a disk or in a bucket | KMS, CloudHSM\nIn transit | Data that moves over a network | TLS (HTTPS) with ACM, VPN',
        a: 'Encrypt both for good security.\nAWS Certificate Manager (ACM) creates and renews TLS certificates for load balancers, CloudFront and API Gateway.',
        tip: 'HTTPS certificate means ACM. Encryption key means KMS.',
      },
      {
        title: 'Tasks that only the root user can do',
        a: 'Close an AWS account that is not in an organization.\nChange the email address, password or access keys of the root user.\nGive back permissions when the only IAM admin removed their own by mistake.\nAllow IAM users to see the Billing console.\nRepair an S3 bucket policy that blocks everyone.\nIn an organization, the management account can do some of these for member accounts.',
        tip: 'Creating IAM users or starting EC2 servers does not need root.',
      },
      {
        title: 'Policies, passwords and ways to sign in',
        table: 'Word | Meaning\nAWS managed policy | Ready policy, written and updated by AWS\nCustomer managed policy | Your own policy, with exactly the permissions you want\nFederation | People sign in with an identity from another system, such as the company login\nCross-account role | Someone in account A gets temporary access to account B\nSecrets Manager | Stores passwords and can rotate them automatically\nParameter Store | Stores settings and secrets, without built-in rotation',
        a: 'A password policy sets the length and the kinds of characters, and when a password must change.\nStart with few permissions and add more only when needed (least privilege).\nParameter Store is part of Systems Manager.',
        tip: 'Access to another account means a role, not a new user.',
      },
      {
        title: 'ACM, Directory Service and Resource Access Manager',
        table: 'Service | Job\nCertificate Manager (ACM) | TLS certificates for HTTPS\nDirectory Service | Microsoft Active Directory in AWS\nResource Access Manager (RAM) | Shares resources, such as subnets, with other accounts',
        a: 'With RAM you do not need to create the same resource again in each account.',
        tip: 'Active Directory means Directory Service.',
      },
      {
        title: 'Where are the security logs?',
        table: 'Log | Shows\nCloudTrail | API calls: who did what\nCloudWatch Logs | Messages from apps and servers\nVPC Flow Logs | Network traffic in the VPC (IP, port, accepted or rejected)\nS3 server access logs | Requests to a bucket\nLoad balancer access logs | Requests to a load balancer',
        a: 'Logs are often kept in S3 or CloudWatch Logs.',
        tip: 'Rejected network traffic means VPC Flow Logs.',
      },
      {
        title: 'Compliance and security information',
        table: 'Need | Look here\nCompliance reports and agreements | AWS Artifact\nSecurity news and how-to articles | AWS Security Blog\nSecurity guides and bulletins | AWS Security Center\nAnswers to common questions | AWS Knowledge Center\nSecurity products of other companies | AWS Marketplace',
        a: 'Rules depend on the country and the industry. Examples: GDPR for personal data in the EU, HIPAA for health data in the USA, PCI DSS for card payments.\nNot every AWS service is covered by every compliance program. Check the list of services in scope.\nAWS being compliant does not make your app compliant. You must do your part.',
      },
    ],
  },
  {
    topic: 'Compute and containers',
    notes: [
      {
        title: 'EC2 basics',
        a: 'EC2 gives you virtual servers that you can start and stop at any time.\nUser data is a script that runs at the first start.\nInstance metadata is information about the running instance, such as its ID and IP.\nAn AMI is the image used to launch an instance.\nEC2 Instance Connect opens SSH in the browser.',
        tip: '"Bootstrap script" means user data.',
      },
      {
        title: 'Which compute service should I choose?',
        table: 'Service | Choose it when | Serverless?\nEC2 | You need full control of the server | No\nLambda | Short code that runs on an event (up to 15 minutes) | Yes\nFargate | You run containers and want no servers | Yes\nECS or EKS | You need to manage many containers | With Fargate\nElastic Beanstalk | You want to upload a web app and let AWS set it up | No\nLightsail | You want a simple server at a fixed monthly price | No',
        a: 'Serverless means you do not manage servers and you pay only for use.\nBeanstalk is not serverless because it creates EC2 instances.',
      },
      {
        title: 'Auto Scaling and load balancers',
        table: 'Name | Job\nEC2 Auto Scaling | Adds or removes instances with demand\nApplication Load Balancer | Shares HTTP and HTTPS traffic (layer 7)\nNetwork Load Balancer | Shares TCP, UDP and TLS traffic (layer 4), very fast\nGateway Load Balancer | Sends traffic through security appliances',
        a: 'Auto Scaling changes the number of servers. A load balancer shares the traffic between them.\nThey are usually used together over several Availability Zones.',
      },
      {
        title: 'EC2 instance families',
        table: 'Family | Good for\nGeneral purpose | Web servers, small apps\nCompute optimized | Heavy CPU work\nMemory optimized | Large caches and databases in memory\nStorage optimized | Very fast local disks\nAccelerated computing | GPU work, machine learning',
        a: 'The AMI must be in the same Region as the instance. You can copy an AMI to another Region.',
      },
      {
        title: 'ECR, ECS, Fargate and EKS',
        table: 'Name | Job\nECR | Stores container images\nECS | Runs and manages containers\nEKS | The same with Kubernetes\nFargate | Runs the containers of ECS or EKS without servers\nAWS Batch | Plans and runs very many batch jobs',
        a: 'You need access to the servers: ECS with EC2. You want no servers: Fargate.',
      },
      {
        title: 'Kinds of scaling policies',
        table: 'Policy | Use it when\nTarget tracking | You want to keep a value, such as CPU at 40%\nScheduled | You know the time\nPredictive | Traffic repeats each day or week\nStep | You want bigger steps for bigger alarms',
        a: 'Auto Scaling also replaces unhealthy instances.',
      },
    ],
  },
  {
    topic: 'Storage',
    notes: [
      {
        title: 'S3, EBS, EFS or instance store?',
        table: 'Service | Type | Who can use it\nS3 | Objects (files with a key) | Anyone with permission, through an API\nEBS | Block storage (a disk) | EC2 in the same Availability Zone\nEFS | Shared file system (NFS) | Many EC2 and on-premises Linux servers\nInstance store | Temporary disk | One EC2 instance; lost when it stops\nStorage Gateway | Bridge | On-premises apps that need AWS storage',
        a: 'S3 is flat. Folders are only prefixes in the object key.\nS3 can host a static website without a server.',
        tip: 'Shared and mounted by many servers means EFS.',
      },
      {
        title: 'S3 storage classes compared',
        table: 'Class | Minimum days | Retrieval fee | Use it for\nStandard | None | No | Data used often\nIntelligent-Tiering | None | No | Unknown or changing use\nStandard-IA | 30 | Yes | Used rarely, needed fast\nOne Zone-IA | 30 | Yes | Rare use, easy to create again (one zone)\nGlacier Instant Retrieval | 90 | Yes | Archive, needed in milliseconds\nGlacier Flexible Retrieval | 90 | Yes | Archive, wait minutes to hours\nGlacier Deep Archive | 180 | Yes | Cheapest, wait hours',
        a: 'All classes are designed for 99.999999999% (11 nines) durability.\nLifecycle rules move objects to cheaper classes or delete them after some days.',
        tip: 'Only Standard and Intelligent-Tiering have no minimum days and no retrieval fee.',
      },
      {
        title: 'S3 features to remember',
        table: 'Feature | What it does\nTransfer Acceleration | Faster uploads from far away, through edge locations\nReplication (CRR, SRR) | Copies objects to another bucket, Region or account\nVersioning | Keeps old versions of an object\nLifecycle rules | Moves or deletes objects automatically\nBucket policy | Controls who has access',
        a: 'Free: data in from the internet, data to EC2 in the same Region, and data to CloudFront.\nNot free: storage, requests, and data out to the internet or to another Region.',
      },
      {
        title: 'EBS facts',
        a: 'A volume stays in one Availability Zone. To move it, make a snapshot.\nSnapshots are kept in S3 by AWS and save only changed blocks.\nYou pay for the size, the type and any extra IOPS.\nAn instance store is faster but temporary.',
      },
      {
        title: 'FSx and Storage Gateway types',
        table: 'Name | Use it for\nFSx for Windows File Server | Windows shared files (SMB)\nFSx for Lustre | High-performance computing\nFile Gateway | On-premises files kept in S3\nVolume Gateway | On-premises disks with a copy in AWS\nTape Gateway | Backup software that uses tapes',
        a: 'EFS is for Linux (NFS). Windows apps need FSx for Windows File Server.',
      },
      {
        title: 'Moving data to AWS',
        table: 'Service | Use it for\nDataSync | Online copy on a schedule, only changes\nSnowball | A physical device for very large data and slow internet\nData Transfer Terminal | A place where you bring your own disks\nDatabase Migration Service | Moving databases while they run\nTransfer Family | Files through SFTP\nElastic Disaster Recovery | Constant copy of servers for recovery',
        a: 'Since 7 November 2025, Snowball Edge is only for existing customers.\nNew customers use DataSync or Data Transfer Terminal. Practice questions still use Snowball.\nAWS OpsHub is a desktop app for setting up and using Snow devices.',
      },
      {
        title: 'S3 Express One Zone and access logs',
        a: 'Express One Zone is the fastest class: single-digit milliseconds, in one zone.\nS3 server access logs record each request to a bucket.\nVersioning protects you from deleting objects by mistake.',
      },
      {
        title: 'AWS Backup',
        a: 'One place to plan and control backups of many services, such as EBS, EFS, RDS, DynamoDB and S3.\nYou make a backup plan: how often, and how long to keep the copies.\nIt can copy backups to another Region or another account.',
        tip: '"Central backup for many services" means AWS Backup. Lifecycle rules only move or delete S3 objects.',
      },
    ],
  },
  {
    topic: 'Databases',
    notes: [
      {
        title: 'Which database should I choose?',
        table: 'Service | Type | Use it for\nRDS | Relational (SQL) | Normal business apps\nAurora | Relational, fast, MySQL and PostgreSQL compatible | Large SQL apps\nDynamoDB | NoSQL, no fixed schema | Very fast access at any size\nRedshift | Data warehouse | Reports and analysis on large data\nElastiCache | In-memory cache | Very fast repeated reads\nNeptune | Graph | Data with many connections, knowledge graphs\nDocumentDB | Document (MongoDB compatible) | JSON documents',
        a: 'RDS, Aurora and Redshift need a schema. DynamoDB does not.',
        tip: '"Schemaless" or "key-value" means DynamoDB.',
      },
      {
        title: 'RDS Multi-AZ or read replica?',
        table: 'Point | Multi-AZ (one standby) | Read replica\nMain goal | High availability | Faster reads\nCopying | Synchronous | Asynchronous\nCan you read from it? | No | Yes\nWhere | Another zone | Same zone, another zone or another Region\nWhen the main one fails | Automatic failover | You promote it',
        a: 'Both can help in disaster recovery.\nA Multi-AZ cluster with two standbys can also serve reads.',
      },
      {
        title: 'DynamoDB extras',
        a: 'DAX is a memory cache made for DynamoDB. Reads take microseconds.\nGlobal tables keep copies in several Regions, and you can write in all of them.\nReserved capacity lowers the price of steady use.',
        tip: '"Active-active in two Regions, NoSQL" means DynamoDB global tables.',
      },
      {
        title: 'Database on EC2 or a managed database?',
        table: 'Task | On EC2 | On RDS\nInstall and patch | You | AWS\nBackups | You | Automatic\nHigh availability | You build it | Multi-AZ option\nAccess to the operating system | Yes | No',
        a: 'Choose RDS or Aurora for most apps, because there is less work.\nChoose EC2 when you need full control or a database that RDS does not support.',
      },
      {
        title: 'DMS or SCT?',
        table: 'Tool | Job\nDatabase Migration Service (DMS) | Moves the data\nSchema Conversion Tool (SCT) | Changes the schema and code to another database engine',
        a: 'Same engine (MySQL to MySQL): DMS is enough.\nDifferent engine (Oracle to Aurora PostgreSQL): convert the schema first, then move the data with DMS.\nThe old database keeps working while DMS copies.',
      },
    ],
  },
  {
    topic: 'Networking',
    notes: [
      {
        title: 'Parts of a VPC',
        table: 'Part | Job\nVPC | Your private, isolated network\nSubnet | A range of IP addresses in the VPC\nRoute table | Rules for where traffic goes\nInternet gateway | Connects the VPC to the internet\nNAT gateway | Lets private servers reach the internet, but not the other way\nSecurity group | Firewall for an instance; remembers connections\nNetwork ACL | Firewall for a subnet; checks both directions',
        a: 'API Gateway, Storage Gateway and S3 are not parts of a VPC.',
      },
      {
        title: 'How to connect networks',
        table: 'Need | Use\nTwo VPCs | VPC peering\nMany VPCs and a data center | Transit Gateway\nPrivate, dedicated line from your site | Direct Connect\nEncrypted tunnel over the internet | Site-to-Site VPN\nVPC to S3 or DynamoDB, private | Gateway endpoint\nVPC to SQS and most other services, private | Interface endpoint (PrivateLink)',
        a: 'Peering is not transitive: if A is joined to B, and B to C, A still cannot reach C.\nA Direct Connect line takes weeks to set up. A VPN is quick.',
        tip: 'Gateway endpoint: only S3 and DynamoDB.',
      },
      {
        title: 'Route 53 routing policies',
        table: 'Policy | Use it to\nSimple | Send traffic to one resource\nWeighted | Split traffic by percentage\nLatency | Use the Region with the lowest delay\nFailover | Switch to a backup when the main one fails\nGeolocation | Answer by the user\'s country or area\nGeoproximity | Answer by distance, with a bias\nMultivalue answer | Return up to eight healthy addresses',
        a: 'Route 53 is the DNS service of AWS. It turns names into IP addresses.\nIt also does domain registration (you can buy a domain name) and health checks.',
      },
      {
        title: 'CloudFront or Global Accelerator?',
        table: 'Point | CloudFront | Global Accelerator\nMain job | Caches content near users | Sends traffic over the AWS network\nTraffic | HTTP and HTTPS | TCP and UDP\nFixed IP addresses | Not by default | Yes\nGood for | Websites, images, video | Games, voice, fast failover',
        a: 'Both use the same AWS edge locations.',
      },
      {
        title: 'Parts of a Site-to-Site VPN',
        table: 'Part | Side\nCustomer gateway | Your company\nVirtual private gateway or Transit Gateway | AWS',
        a: 'The VPN goes over the internet but is encrypted.',
        tip: '"What is set up on the company side?" means customer gateway.',
      },
      {
        title: 'API Gateway and Client VPN',
        table: 'Service | Job\nAPI Gateway | Creates, protects and manages APIs\nSite-to-Site VPN | Connects a whole office or data center\nClient VPN | Connects the laptop of one person',
        a: 'API Gateway often calls Lambda, so you can build an API without servers.\nAWS VPN has two parts: Site-to-Site VPN and Client VPN.',
        tip: 'People who work from home means Client VPN.',
      },
    ],
  },
  {
    topic: 'Messaging and analytics',
    notes: [
      {
        title: 'SQS, SNS, EventBridge, MQ or Kinesis?',
        table: 'Service | Use it for\nSQS | A queue: one part waits for another\nSNS | One message to many receivers, email and SMS\nEventBridge | Events between services, and schedules\nAmazon MQ | Moving an existing RabbitMQ or ActiveMQ app\nKinesis Data Streams | Streaming big data in real time\nStep Functions | Workflows with many steps',
        a: 'A queue keeps messages until they are read. A topic sends them at once.',
        tip: '"Move an existing message broker" means Amazon MQ. "No message may be lost" means SQS.',
      },
      {
        title: 'Analytics services',
        table: 'Service | Job\nAthena | SQL on S3 files, no servers\nRedshift | Data warehouse\nGlue | Cleans and prepares data (ETL)\nEMR | Hadoop and Spark clusters\nQuickSight | Dashboards (now called Quick Sight, part of Quick)\nOpenSearch | Search and log analysis\nIoT Core | Connects devices to AWS',
        a: 'Athena is the easiest way to run SQL on files in S3.',
      },
      {
        title: 'Business apps: Amazon Connect and SES',
        table: 'Service | Job\nAmazon Connect | Contact center: phone calls and chat with customers\nSimple Email Service (SES) | Sends large numbers of emails',
        a: 'SNS sends short alerts. SES sends real emails to customers, such as receipts and newsletters.\nAmazon Connect is now called Amazon Connect Customer.',
        tip: 'Call center means Connect. Marketing email means SES.',
      },
    ],
  },
  {
    topic: 'Deployment and management',
    notes: [
      {
        title: 'Deployment tools',
        table: 'Service | Job\nCloudFormation | Creates infrastructure from a template\nStackSets | Does the same in many accounts and Regions\nCodeBuild | Builds and tests code\nCodeDeploy | Releases code to EC2, Lambda, ECS and on-premises servers\nCodePipeline | Joins build, test and release steps\nElastic Beanstalk | Runs your web app with little setup\nSystems Manager | Patches servers and runs commands\nService Catalog | List of approved products for teams\nDevice Farm | Tests apps on real phones and browsers',
        a: 'CloudFormation is infrastructure as code. CodeDeploy is for application code.',
        tip: '"Patch and run commands at scale" means Systems Manager.',
      },
      {
        title: 'AI services in one line each',
        table: 'Service | Job\nTranslate | One language to another\nTranscribe | Speech to text\nPolly | Text to speech\nRekognition | Finds things in images and video\nComprehend | Finds meaning and feeling in text\nLex | Chatbots\nTextract | Reads text and tables from documents\nSageMaker | Build and train your own models\nPersonalize | Recommendations for users\nKendra | Smart search in documents',
        a: 'Remember: Polly talks like a parrot, and Transcribe writes what it hears.',
      },
      {
        title: 'More developer tools',
        table: 'Service | Job\nCDK | Infrastructure in a programming language\nCodeCommit | Private Git repository\nCodeArtifact | Packages for npm, Maven and others\nCodeGuru | Code review and slow code\nX-Ray | Traces requests through microservices\nFault Injection Service | Breaks parts on purpose (chaos engineering)\nEC2 Image Builder | Builds fresh server images\nResource Groups | Groups resources to manage them together\nSession Manager | A shell without open ports',
        a: 'CloudFormation templates are YAML or JSON. With CDK you write Python, JavaScript or another language.',
      },
      {
        title: 'Three ways to use AWS',
        a: 'The console for people, the CLI for commands, and the SDK for code.\nPeople sign in with a password and MFA.\nPrograms use access keys. On EC2 and Lambda use a role.',
      },
      {
        title: 'Names that changed',
        table: 'Old name | Now\nAppStream 2.0 | WorkSpaces Applications\nCloudEndure Disaster Recovery | Elastic Disaster Recovery\nAWS SSO | IAM Identity Center\nQuick Starts | Partner Solutions\nFault Injection Simulator | Fault Injection Service\nCloudWatch Events | EventBridge\nQuickSight | Quick Sight, part of Quick\nKendra | Closed to new customers since 30 July 2026\nCodeGuru Reviewer | No new repositories since 7 November 2025\nAmazon Connect | Amazon Connect Customer\nApplication Migration Service | AWS Transform MGN',
        a: 'New names can appear in the exam, while practice tests often have the old ones.',
      },
      {
        title: 'Desktops and frontend apps',
        table: 'Service | Job\nWorkSpaces | A full virtual desktop for each person\nAppStream 2.0 (WorkSpaces Applications) | Streams one application to the browser\nWorkSpaces Secure Browser | A safe browser for internal websites\nAmplify | Builds and hosts web and mobile apps',
        a: 'WorkSpaces Secure Browser is closed to new customers since 29 October 2026, but it is still in the exam guide.',
        tip: 'Whole desktop means WorkSpaces. One app means AppStream 2.0.',
      },
      {
        title: 'Migration services',
        table: 'Service | Job\nMigration Evaluator | Makes a business case: what would AWS cost?\nApplication Discovery Service | Collects data about your servers before the move\nMigration Hub | Follows all migrations in one place\nApplication Migration Service (MGN) | Moves servers as they are (rehost)\nDMS and SCT | Move and convert databases',
        a: 'Migration Hub and Application Discovery Service take no new customers and end on 31 March 2027. AWS Transform replaces them.\nThe exam guide still lists them.',
        tip: 'Order: evaluate the cost, discover the servers, move them.',
      },
      {
        title: 'Service Quotas, License Manager and other management tools',
        table: 'Service | Job\nService Quotas | See your limits and ask for more\nLicense Manager | Follows software licences\nCompute Optimizer | Suggests better sizes\nWell-Architected Tool | Checks your design with questions\nAWS Auto Scaling | One scaling plan for several services, such as EC2, ECS and DynamoDB\nHealth API | Health events for your own tools',
        a: 'A quota is a limit, such as the number of EC2 servers in a Region. Many quotas can be raised on request.\nThe Health API lets your own tools read Health Dashboard events. It needs a paid support plan.',
      },
      {
        title: 'Amazon Q',
        a: 'Amazon Q is the AI assistant of AWS. It answers questions in normal language.\nAmazon Q Developer helps with code and AWS questions. Amazon Q Business answers from company documents.\nBoth are changing. Q Business is closed to new customers, and AWS suggests Amazon Quick.\nThe paid plans and editor plugins of Q Developer end on 30 April 2027, and AWS suggests Kiro.',
        tip: '"AI assistant that answers questions" means Amazon Q. "Build a chatbot" means Lex.',
      },
      {
        title: 'One time or again and again?',
        a: 'The console is good for learning and for a task you do once.\nUse infrastructure as code (CloudFormation) when you need the same setup many times, such as test and production.\nUse the CLI or SDK for scripts and for your own programs. All of them call the AWS APIs.',
        tip: '"Repeatable" or "same environment every time" means infrastructure as code.',
      },
    ],
  },
  {
    topic: 'Billing and support',
    notes: [
      {
        title: 'EC2 pricing options',
        table: 'Option | Best for | Price\nOn-Demand | Short, spiky work that must not stop | Full price, no commitment\nReserved Instances | Steady use for 1 or 3 years | Large discount (up to about 72%)\nSavings Plans | Steady spending for 1 or 3 years, more flexible | Large discount (up to about 72%)\nSpot | Work that can be interrupted | Up to 90% off\nDedicated Host | Software licences tied to a server, compliance | Highest',
        a: 'AWS can take a Spot Instance back with a two-minute warning.\nRDS also has Reserved Instances. S3 does not.',
        tip: 'Critical and short means On-Demand. Can be interrupted means Spot. One year and steady means Reserved.',
      },
      {
        title: 'Cost tools',
        table: 'Tool | Use it to\nPricing Calculator | Estimate cost before you build\nCost Explorer | See past cost in charts and a forecast\nAWS Budgets | Get alerts on real or forecast cost, and on low reservation use\nCost and Usage Report | Get the most detailed raw data\nCloudWatch billing alarm | Get an alert on actual charges only\nTrusted Advisor | Find idle or underused resources',
        a: 'Before you build: Pricing Calculator. To look back: Cost Explorer. To get an alert: Budgets.',
      },
      {
        title: 'AWS Organizations and consolidated billing',
        a: 'One bill for many accounts, at no extra cost.\nUsage is added together, so you get volume discounts sooner.\nUnused Reserved Instances in one account can cover another account.\nA zonal Reserved Instance covers only its own zone. A regional one covers all zones in the Region.\nService control policies (SCPs) limit what accounts can do.',
      },
      {
        title: 'AWS Support plans: old and new names',
        table: 'Old plan (in many practice tests) | Key facts | Now\nBasic | Free. Core Trusted Advisor checks, Health Dashboard | Still there\nDeveloper | Support in business hours, no Support API | Ended 1 January 2027\nBusiness | 24/7 support, all Trusted Advisor checks, Support API | Ended; use Business Support+\nEnterprise On-Ramp | Pool of TAMs, 30 minutes for critical cases | Ended; moved to Enterprise\nEnterprise | Designated TAM, 15 minutes for critical cases | Still there',
        a: 'The paid plans are now Business Support+, Enterprise Support and Unified Operations.\nResponse time for critical cases: 30 minutes, 15 minutes and 5 minutes.\nThe old plans stay available in AWS GovCloud.\nThe Health Dashboard is for everyone.',
        tip: 'Designated Technical Account Manager (TAM) means Enterprise. Check the current exam guide to see which plan names your exam uses.',
      },
      {
        title: 'AWS Marketplace',
        a: 'It is an online shop for software that runs on AWS.\nYou can buy software as an AMI or as SaaS, and the cost appears on your AWS bill.\nSoftware companies can sell their products there.',
      },
      {
        title: 'Billing facts to remember',
        a: 'You mainly pay for compute, storage and data going out.\nData in from the internet is free. EC2 to S3 in the same Region is free.\nEC2 On-Demand for Linux and Windows is billed per second, with a minimum of 60 seconds.\nLambda is billed by the number of requests and the running time.\nThe credit that ends first is used first, on the service with the highest charge that it is valid for.\nSeparate invoices need separate accounts.',
      },
      {
        title: 'Services that are free in themselves',
        table: 'Free | You pay for\nIAM | Nothing\nAuto Scaling | The instances\nElastic Beanstalk | The instances, load balancer and storage\nCloudFormation | The resources in the template\nOrganizations | The use in each account\nShield Standard | Nothing',
        a: 'You pay only for the resources that they create.',
      },
      {
        title: 'Reserved Instances and Savings Plans in detail',
        table: 'Option | Detail\nStandard RI | Biggest discount; you cannot change the family\nConvertible RI | Smaller discount; you can exchange it\nCompute Savings Plan | EC2, Fargate and Lambda in any Region\nEC2 Instance Savings Plan | One family in one Region, bigger discount\nSageMaker AI Savings Plan | Machine learning instances\nDatabase Savings Plan | Database services such as RDS, Aurora and DynamoDB',
        a: 'The term is 1 or 3 years. Three years and more money upfront give the biggest discount.\nA budget for reservations warns you when they are not used enough.\nOlder tests know only two Savings Plans: Compute and EC2 Instance.',
      },
      {
        title: 'Cost allocation tags and budgets',
        a: 'A tag key has one value on each resource.\nAWS-generated tags are made by AWS, such as createdBy. User-defined tags are made by you.\nActivate both kinds separately before they show in Cost Explorer and the Cost and Usage Report.\nBudget types: cost, usage, reservation and Savings Plans.\nCompute Optimizer suggests better sizes from your past use.\nTCO compares all costs: power, cooling, hardware and the people who run it.',
      },
      {
        title: 'Dedicated Instances and Capacity Reservations',
        table: 'Option | What you get\nDedicated Host | A whole physical server; you see sockets and cores (good for BYOL)\nDedicated Instance | Hardware that no other customer uses, but you do not control the server\nCapacity Reservation | A sure place for your servers in one Availability Zone',
        a: 'A Capacity Reservation has no 1 or 3 year contract, but you pay even if you do not use it.\nIt gives no discount. You can use it together with Savings Plans or regional Reserved Instances.',
        tip: '"Must be sure that capacity is there" means Capacity Reservation. "Own licence per core" means Dedicated Host.',
      },
      {
        title: 'Reserved Instance flexibility',
        a: 'A regional Reserved Instance covers any zone in the Region. For Linux it also covers other sizes in the same family.\nA zonal one also reserves capacity, but only in one zone and for one size.\nA Convertible one can be exchanged for another family.\nIn AWS Organizations, other accounts can use the discount. The management account can turn sharing off.',
        tip: 'Regional means flexible. Zonal means capacity is reserved.',
      },
      {
        title: 'Data transfer and storage prices',
        table: 'Path | Cost\nInternet to AWS | Free\nAWS to the internet | You pay per GB, after a small free amount\nOne Region to another | You pay\nBetween Availability Zones | You usually pay a small price\nSame zone with private IP | Free',
        a: 'For S3 you pay for GB stored, requests, retrieval from cheaper classes, and data out.\nFor EBS you pay for the size you create, even if it is empty. For EFS you pay for what you store.\nColder storage is cheaper to keep but costs more to read.',
        tip: 'In is free. Out costs money.',
      },
      {
        title: 'AWS Partners and what they do',
        table: 'Partner type | Job\nIndependent software vendor (ISV) | Makes software that runs on AWS\nSystem integrator (SI) | Plans, builds and moves systems for customers',
        a: 'The AWS Partner Network (APN) is the worldwide group of companies that work with AWS.\nBenefits for partners: training and certification, events, and volume discounts.\nAWS solutions architects and AWS Professional Services are AWS staff, not partners.',
        tip: '"Sells software" means ISV. "Helps you build or move" means system integrator.',
      },
      {
        title: 'Where to find AWS technical help',
        table: 'Place | What you find\nDocumentation | How each service works\nWhitepapers | Long papers on design, security and cost\nAWS blogs | News and examples\nPrescriptive Guidance | Tested steps and patterns for migration and modern apps\nKnowledge Center | Answers to frequent questions\nre:Post | Community questions and answers\nSupport Center | Open and follow support cases',
        a: 'Customer service for account and billing questions is free for everyone.\nMarketplace also helps you follow costs and control who in the company can use which software.',
      },
    ],
  },
]

export const notes = sections.flatMap((section) => section.notes)
