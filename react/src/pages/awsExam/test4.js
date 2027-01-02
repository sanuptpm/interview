import { BILLING, CONCEPTS, SECURITY, TECH } from './domains.js'

export default [
  {
    q: 'What can AWS WAF do for a web application?',
    domain: SECURITY,
    right: [
      ['Block every request except the ones you allow', 'You can set the default action to block and allow only trusted requests, for example from known IP addresses.'],
      ['Find and block requests that contain SQL injection', 'WAF reads the request and matches it against rules for SQL injection, cross-site scripting and other web attacks.'],
    ],
    wrong: [
      ['Stop all network attacks at layers 3 and 4', 'WAF works only at layer 7 (HTTP and HTTPS). AWS Shield handles layers 3 and 4.'],
      ['Inspect the DNS queries sent to Route 53', 'WAF protects HTTP resources such as CloudFront, an Application Load Balancer and API Gateway, not DNS.'],
      ['Give you a 24/7 DDoS response team', 'The response team comes with AWS Shield Advanced.'],
    ],
  },
  {
    q: 'Which S3 storage class has no minimum storage duration charge?',
    domain: TECH,
    right: [['S3 Standard', 'You pay only for the time the object is stored, even if you delete it after one day.']],
    wrong: [
      ['S3 Standard-IA', 'It charges for at least 30 days.'],
      ['S3 One Zone-IA', 'It charges for at least 30 days.'],
      ['S3 Glacier Flexible Retrieval', 'It charges for at least 90 days.'],
    ],
    note: 'S3 Intelligent-Tiering also has no minimum duration. Glacier Deep Archive has the longest: 180 days.',
  },
  {
    q: 'A customer database app must stay reachable 24/7, but it is not mission-critical. In a disaster it can run on fewer servers for a while. Which disaster recovery strategy fits at a fair cost?',
    domain: CONCEPTS,
    right: [['Warm standby', 'A small but working copy always runs in the second Region. It takes traffic at once and is then scaled up.']],
    wrong: [
      ['Backup and restore', 'It is the cheapest, but recovery takes hours, so the app would be down.'],
      ['Pilot light', 'Only the data is kept live. Servers must be started first, so it cannot take traffic at once.'],
      ['Multi-site active-active', 'It has almost no downtime but costs the most. Use it for mission-critical systems.'],
    ],
    note: 'From cheap and slow to costly and fast: backup and restore, pilot light, warm standby, multi-site.',
  },
  {
    q: 'A company is moving to serverless. Which jobs suit AWS Lambda?',
    domain: TECH,
    right: [
      ['Clean and transform data before it is saved to S3', 'Lambda is good for short jobs such as filtering, sorting or converting data.'],
      ['Run code when an item in a DynamoDB table changes', 'Lambda is event-driven. DynamoDB, S3, API Gateway and many other services can trigger it.'],
    ],
    wrong: [
      ['Host a low-latency database server', 'A function runs for at most 15 minutes and keeps no permanent state, so it cannot host a database.'],
      ['Run a container orchestration service', 'Use ECS or EKS for that. Lambda can start from a container image, but it does not manage containers.'],
      ['Act as the permanent store for secrets', 'Lambda is compute, not storage. Keep secrets in Secrets Manager or Parameter Store.'],
    ],
  },
  {
    q: 'A team wants one place to patch servers, run commands and collect software inventory, both on AWS and on-premises. Which service should it use?',
    domain: TECH,
    right: [['AWS Systems Manager', 'It has Patch Manager, Run Command and Inventory, and works for EC2 and on-premises servers.']],
    wrong: [
      ['AWS Config', 'It records resource settings and checks them against rules. It does not patch servers.'],
      ['AWS Service Catalog', 'It offers a list of approved products that teams may launch.'],
      ['AWS CloudFormation', 'It creates infrastructure from templates. It does not run daily server tasks.'],
    ],
  },
  {
    q: 'Which of these are parts of an Amazon VPC?',
    domain: CONCEPTS,
    right: [
      ['Subnet', 'A subnet is a range of IP addresses inside the VPC.'],
      ['Internet gateway', 'You attach it to the VPC so that resources can reach the internet.'],
    ],
    wrong: [
      ['S3 object', 'Objects live in S3 buckets, outside your VPC.'],
      ['AWS Storage Gateway', 'It connects on-premises systems to AWS storage. It is a separate service.'],
      ['Amazon API Gateway', 'It is a managed service for publishing APIs, not a part of a VPC.'],
    ],
  },
  {
    q: 'Which two are serverless compute services?',
    domain: CONCEPTS,
    right: [
      ['AWS Lambda', 'It runs your functions. There are no servers to manage and no charge when nothing runs.'],
      ['AWS Fargate', 'It runs containers for ECS and EKS without EC2 servers to manage.'],
    ],
    wrong: [
      ['Amazon EC2', 'You choose, patch and manage the virtual servers yourself.'],
      ['AWS Elastic Beanstalk', 'It automates deployment, but EC2 servers still run in your account.'],
      ['Amazon Lightsail', 'It gives you simple virtual servers at a monthly price.'],
    ],
  },
  {
    q: 'Which S3 data transfers are free?',
    domain: BILLING,
    right: [
      ['Data coming in from the internet', 'AWS does not charge for data transferred into S3 from the internet.'],
      ['Data going to an EC2 instance in the same Region', 'Transfer between S3 and EC2 inside one Region is free.'],
    ],
    wrong: [
      ['Data going to an EC2 instance in any Region', 'You pay when data crosses from one Region to another.'],
      ['Storing objects in S3 Standard', 'You pay for each GB stored per month.'],
      ['Storing objects in S3 Glacier', 'It is cheap, but you still pay for storage.'],
    ],
    note: 'Transfer from S3 to CloudFront is also free.',
  },
  {
    q: 'Under the shared responsibility model, which task belongs to AWS?',
    domain: SECURITY,
    right: [['Patching the network infrastructure', 'AWS looks after security OF the cloud: hardware, network, buildings and the host software.']],
    wrong: [
      ['Patching the guest operating system on EC2', 'The guest OS is yours to patch.'],
      ['Managing IAM users and permissions', 'You decide who can access what.'],
      ['Protecting application traffic and communications', 'You configure encryption and network protection for your own traffic.'],
    ],
  },
  {
    q: 'Which service automates releasing application code to existing EC2 instances?',
    domain: TECH,
    right: [['AWS CodeDeploy', 'It deploys code to EC2, on-premises servers, Lambda and ECS, with rolling updates and health checks.']],
    wrong: [
      ['AWS CodeBuild', 'It compiles the code and runs tests. It does not release the result.'],
      ['AWS CloudFormation', 'It creates infrastructure. Releasing app code is not its main job.'],
      ['AWS Elastic Beanstalk', 'It creates and runs a full environment for your app. It is a platform, not a deployment tool for servers you already have.'],
    ],
  },
  {
    q: 'A company has one VPC for each department and wants to link them all to its own data center. Which two services work together best?',
    domain: CONCEPTS,
    right: [
      ['AWS Transit Gateway', 'It is a central hub. Each VPC and the data center connect to it once.'],
      ['AWS Direct Connect', 'It gives a private, dedicated line from the data center to AWS.'],
    ],
    wrong: [
      ['VPC peering', 'It links only two VPCs at a time and is not transitive, so many VPCs need many connections.'],
      ['Internet gateway', 'It connects a VPC to the public internet, not to a data center.'],
      ['AWS Storage Gateway', 'It is for storage access, not for joining networks.'],
    ],
  },
  {
    q: 'Which two support plans let you open and manage support cases through the AWS Support API?',
    domain: BILLING,
    right: [
      ['Business Support', 'The Support API starts at the Business level.'],
      ['Enterprise Support', 'It includes the Support API and a designated Technical Account Manager (TAM).'],
    ],
    wrong: [
      ['Basic Support', 'This free plan has no technical support cases and no Support API.'],
      ['Developer Support', 'It gives support by web in business hours, without the Support API.'],
      ['Corporate Support', 'There is no plan with this name.'],
    ],
    note: 'AWS changed its plans. Developer, Business and Enterprise On-Ramp ended on 1 January 2027 (they stay in AWS GovCloud). The paid plans are now Business Support+, Enterprise Support and Unified Operations. Practice tests may still use the old names.',
  },
  {
    q: 'Which storage service has lifecycle rules that move objects to cheaper classes or delete them?',
    domain: TECH,
    right: [['Amazon S3', 'Transition rules move objects to cheaper classes, and expiration rules delete them.']],
    wrong: [
      ['Amazon EBS', 'EBS volumes are disks for EC2 and have no storage classes to move between.'],
      ['EC2 instance store', 'It is temporary storage. The data is lost when the instance stops.'],
      ['AWS Storage Gateway', 'It connects on-premises systems to AWS storage.'],
    ],
  },
  {
    q: 'What is an Availability Zone?',
    domain: SECURITY,
    right: [['One or more data centers in one location in a Region', 'Each zone has its own power, cooling and network, so one failure does not stop the others.']],
    wrong: [
      ['One or more data centers spread over many locations', 'That is closer to a Region, which groups several Availability Zones.'],
      ['One or more server racks in one location', 'A zone is at least one full data center, not just racks.'],
      ['One or more server racks spread over many locations', 'A zone is made of data centers, and they are close together.'],
    ],
  },
  {
    q: 'Which service gives you a logically isolated network in AWS for your resources?',
    domain: TECH,
    right: [['Amazon VPC', 'You choose the IP range, subnets, route tables and gateways of your own private network.']],
    wrong: [
      ['AWS VPN', 'It makes an encrypted tunnel to your network. It does not create the isolated network.'],
      ['Subnet', 'A subnet is only one part of a VPC.'],
      ['Network ACL', 'It is a firewall for subnets inside a VPC.'],
    ],
  },
  {
    q: 'Teams around the world upload large videos to one S3 bucket. How can the uploads be made faster?',
    domain: TECH,
    right: [['S3 Transfer Acceleration', 'Files go to the nearest edge location and then travel over the fast AWS network to the bucket.']],
    wrong: [
      ['Amazon CloudFront', 'Its main job is to cache and deliver content to viewers.'],
      ['AWS Direct Connect', 'It is a fixed line from one site. It takes weeks to set up and does not help teams spread over the world.'],
      ['AWS Global Accelerator', 'It speeds up traffic to applications behind load balancers or EC2, not uploads to S3.'],
    ],
  },
  {
    q: 'Where can you see all IAM users with the state of their passwords, access keys and MFA?',
    domain: SECURITY,
    right: [['IAM credential report', 'It is a file you download from IAM. It lists every user and is useful for audits.']],
    wrong: [
      ['AWS Cost and Usage Report', 'It shows cost and usage details.'],
      ['Amazon Inspector', 'It scans workloads for software vulnerabilities and network exposure.'],
      ['AWS Trusted Advisor', 'It gives best-practice advice, not a list of all users and their credentials.'],
    ],
  },
  {
    q: 'What is a best practice for application design on AWS?',
    domain: CONCEPTS,
    right: [['Build loosely coupled components', 'If one part fails or gets busy, the others keep working. SQS and SNS help to separate the parts.']],
    wrong: [
      ['Build tightly coupled components', 'One failure can spread to the whole system.'],
      ['Build one large monolithic application', 'You must scale and deploy everything together.'],
      ['Make components call each other synchronously', 'A sudden traffic peak can overload the next component. A queue is safer.'],
    ],
  },
  {
    q: 'Two accounts are in one AWS organization. Susan owns five Reserved Instances bought for one specific Availability Zone. In one hour she runs three matching instances and Bob runs six. What is true?',
    domain: BILLING,
    right: [
      ['Five instances get the reserved price and four get the normal price', 'The organization is billed as one account. Nine are running and five are covered.'],
      ['Bob gets the discount only for instances in that same Availability Zone', 'A zonal Reserved Instance applies only to matching instances in its own zone.'],
    ],
    wrong: [
      ['Three instances get the reserved price and six get the normal price', 'Susan\'s two unused reservations are shared with Bob, so five are covered.'],
      ['Bob gets no discount because he bought no Reserved Instances', 'Discounts are shared across the organization unless sharing is turned off.'],
      ['Bob gets the discount in any Availability Zone of the Region', 'That is true only for regional Reserved Instances. These were bought for one zone.'],
    ],
    note: 'Regional Reserved Instances apply in every zone of the Region but do not reserve capacity. Zonal ones apply in one zone and do reserve capacity for the owner.',
  },
  {
    q: 'Which two S3 storage classes have no data retrieval fee?',
    domain: TECH,
    right: [
      ['S3 Standard', 'It is made for data you read often, so reading has no per-GB retrieval fee.'],
      ['S3 Intelligent-Tiering', 'It moves objects between tiers by itself and has no retrieval fee. You pay a small monitoring fee.'],
    ],
    wrong: [
      ['S3 Standard-IA', 'Storage is cheaper, but you pay for each GB you read.'],
      ['S3 One Zone-IA', 'You pay for each GB you read.'],
      ['S3 Glacier Flexible Retrieval', 'It is for archives and has retrieval fees.'],
    ],
  },
  {
    q: 'A team runs its application on EC2 in two AWS Regions. What does this improve most?',
    domain: CONCEPTS,
    right: [['Availability', 'If one Region has a problem, the other can still serve users.']],
    wrong: [
      ['Agility', 'Agility means getting resources and trying ideas quickly.'],
      ['Security', 'Security depends on IAM, encryption and network rules, not on the number of Regions.'],
      ['Scalability', 'Auto Scaling and load balancing are the usual way to scale.'],
    ],
  },
  {
    q: 'Before migrating, a company wants to estimate what its systems would cost on AWS, to compare with its data center. Which tool fits?',
    domain: BILLING,
    right: [['AWS Pricing Calculator', 'It estimates the cost of AWS services before you build anything.']],
    wrong: [
      ['AWS Trusted Advisor', 'It checks resources you already have on AWS.'],
      ['AWS Cost Explorer', 'It shows the cost of your past and current AWS usage.'],
      ['AWS Budgets', 'It sends alerts when AWS cost or usage passes a limit.'],
    ],
    note: 'AWS Migration Evaluator can also build a business case from your on-premises data.',
  },
  {
    q: 'AWS can lower its prices because many thousands of customers share its cloud. What is this advantage called?',
    domain: CONCEPTS,
    right: [['Massive economies of scale', 'AWS buys and runs at a huge scale, so each unit costs less, and prices can drop.']],
    wrong: [
      ['Trade fixed expense for variable expense', 'This means paying for what you use and not buying hardware first.'],
      ['Go global in minutes', 'This means deploying to many Regions quickly.'],
      ['Increase speed and agility', 'This means getting new resources in minutes, not weeks.'],
    ],
  },
  {
    q: 'What are two benefits of AWS Organizations?',
    domain: BILLING,
    right: [
      ['Sharing Reserved Instance discounts between accounts', 'Unused reservations in one account can cover matching use in another.'],
      ['Volume discounts on the combined usage of all accounts', 'Usage is added together on one bill, so you reach cheaper price levels sooner.'],
    ],
    wrong: [
      ['Scanning EC2 instances for vulnerabilities', 'Amazon Inspector does this.'],
      ['Installing patches on EC2 instances', 'Systems Manager Patch Manager does this.'],
      ['Launching Spot Instances in member accounts', 'You launch Spot Instances with EC2 in each account.'],
    ],
  },
  {
    q: 'Which service gives a shared file system that on-premises Linux servers and EC2 instances can both mount?',
    domain: CONCEPTS,
    right: [['Amazon EFS', 'It is a managed NFS file system. On-premises servers reach it through Direct Connect or a VPN.']],
    wrong: [
      ['Amazon EBS', 'An EBS volume can be attached only to EC2 instances.'],
      ['EC2 instance store', 'It is a disk inside the host computer of one EC2 instance.'],
      ['Amazon S3', 'It is object storage that you reach through an API. It is not an NFS file system by itself.'],
    ],
  },
  {
    q: 'Which service creates the same infrastructure in many accounts and Regions?',
    domain: TECH,
    right: [['AWS CloudFormation', 'You describe resources in a template. StackSets deploy it to many accounts and Regions in one step.']],
    wrong: [
      ['AWS CodeDeploy', 'It releases application code, not infrastructure.'],
      ['AWS Systems Manager', 'It manages and patches servers that already exist.'],
      ['AWS Config', 'It records and checks resource settings.'],
    ],
  },
  {
    q: 'Which two statements about Amazon S3 are true?',
    domain: TECH,
    right: [
      ['It stores objects, and each one has a key', 'The key is the object name. You use it to read or write the object.'],
      ['It keeps data in a flat structure without real folders', 'What looks like a folder is only a prefix in the key, such as photos/2026/.'],
    ],
    wrong: [
      ['It is block storage for EC2', 'Block storage is Amazon EBS.'],
      ['It is an elastic file system', 'That is Amazon EFS.'],
      ['You can install a database on it', 'S3 stores files. A database needs a server with a disk, or a service such as RDS.'],
    ],
  },
  {
    q: 'A company wants S3 data in production copied automatically to its test accounts, keeping the object metadata. What should it use?',
    domain: TECH,
    right: [['S3 Replication', 'It copies new objects to other buckets, also in other accounts, and keeps metadata and version IDs.']],
    wrong: [
      ['S3 bucket policy', 'It controls access. It does not copy data.'],
      ['S3 Transfer Acceleration', 'It makes long-distance transfers faster, but does not keep buckets in sync.'],
      ['S3 storage classes', 'They set the price and speed of storage.'],
    ],
    note: 'CRR copies to another Region (compliance, lower latency). SRR copies inside one Region (collecting logs, production to test).',
  },
  {
    q: 'Which load balancer is best for HTTP and HTTPS traffic?',
    domain: TECH,
    right: [['Application Load Balancer', 'It works at layer 7 and can route by path, host name or header.']],
    wrong: [
      ['Network Load Balancer', 'It works at layer 4 for TCP, UDP and TLS with very high performance.'],
      ['AWS Auto Scaling', 'It changes the number of resources. It does not share out traffic.'],
      ['System Load Balancer', 'There is no AWS service with this name.'],
    ],
  },
  {
    q: 'For which two services can you buy Reserved Instances?',
    domain: BILLING,
    right: [
      ['Amazon EC2', 'You commit for one or three years and get a lower hourly price.'],
      ['Amazon RDS', 'Database instances can be reserved in the same way.'],
    ],
    wrong: [
      ['Amazon S3', 'It has no instances. Its price falls with volume and storage class.'],
      ['Amazon CloudFront', 'It has no instances to reserve.'],
      ['AWS IAM', 'IAM is free.'],
    ],
  },
  {
    q: 'Two departments have one VPC each and need to share data privately. What is the simplest way?',
    domain: CONCEPTS,
    right: [['VPC peering', 'It joins two VPCs so that they talk with private IP addresses, also across accounts and Regions.']],
    wrong: [
      ['AWS Site-to-Site VPN', 'It is for connecting your office or data center to AWS over the internet.'],
      ['AWS Direct Connect', 'It is a physical line from your site to AWS.'],
      ['VPC endpoint', 'It connects a VPC privately to AWS services, not to a whole other VPC.'],
    ],
  },
  {
    q: 'How do you connect a VPC privately to an Amazon SQS queue?',
    domain: SECURITY,
    right: [['VPC interface endpoint', 'It puts a private IP address in your subnet for the service, using AWS PrivateLink.']],
    wrong: [
      ['VPC gateway endpoint', 'Gateway endpoints work only for S3 and DynamoDB.'],
      ['Internet gateway', 'It sends traffic through a public path, so it is not private.'],
      ['AWS Direct Connect', 'It connects your own site to AWS.'],
    ],
  },
  {
    q: 'Which Route 53 routing policy sends traffic to one single resource, such as one web server?',
    domain: TECH,
    right: [['Simple routing', 'It is a normal DNS record with no special rules.']],
    wrong: [
      ['Failover routing', 'It switches to a backup resource when the main one is unhealthy.'],
      ['Weighted routing', 'It splits traffic by percentage, for example 90 and 10.'],
      ['Latency-based routing', 'It sends each user to the Region with the lowest delay.'],
    ],
  },
  {
    q: 'Which MFA option is a device that you plug into a USB port?',
    domain: SECURITY,
    right: [['FIDO (U2F) security key', 'You plug it in and touch it. You do not type a code.']],
    wrong: [
      ['Virtual MFA app', 'It is an app on your phone that shows a six-digit code.'],
      ['Hardware token that shows a code', 'It is a small device with a screen. You read the code and type it.'],
      ['Text message (SMS) code', 'The code comes to your phone. AWS no longer offers SMS MFA for IAM users.'],
    ],
  },
  {
    q: 'Where can a company download AWS compliance reports, such as the PCI report?',
    domain: SECURITY,
    right: [['AWS Artifact', 'It is a free self-service place for AWS compliance reports (PCI, SOC, ISO) and agreements.']],
    wrong: [
      ['AWS Trusted Advisor', 'It gives best-practice advice about your account.'],
      ['AWS Secrets Manager', 'It stores and rotates passwords and API keys.'],
      ['AWS Cost and Usage Report', 'It has billing data only.'],
    ],
  },
  {
    q: 'When are EC2 Spot Instances the best choice?',
    domain: TECH,
    right: [['Container jobs on ECS that can be interrupted', 'Spot is up to 90% cheaper, but AWS can take the instance back with a two-minute warning.']],
    wrong: [
      ['Critical batch jobs that must finish on time', 'An interruption could stop the job.'],
      ['Jobs that must start at the same time each day', 'Spot capacity is not guaranteed at a fixed time.'],
      ['A low-cost production database', 'A database must not lose its server without much warning.'],
    ],
  },
  {
    q: 'Which Well-Architected pillar is about choosing the right resource types and sizes for the workload?',
    domain: CONCEPTS,
    right: [['Performance Efficiency', 'It is about using computing resources well: right type, right size, and watching performance.']],
    wrong: [
      ['Cost Optimization', 'It is about avoiding costs you do not need.'],
      ['Reliability', 'It is about recovering from failure and meeting demand.'],
      ['Operational Excellence', 'It is about running, monitoring and improving operations.'],
    ],
    note: 'The six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization and Sustainability.',
  },
  {
    q: 'Which two statements about AWS Global Accelerator are true?',
    domain: TECH,
    right: [
      ['It gives fixed IP addresses as the entry point to your app', 'The addresses stay the same even if you change Regions or load balancers behind them.'],
      ['It suits non-HTTP traffic such as gaming or voice', 'It works with TCP and UDP, not only with HTTP.'],
    ],
    wrong: [
      ['It can host a static website', 'S3 can do that.'],
      ['It does not work with Elastic Load Balancing', 'Load balancers are a common target for it.'],
      ['It uses different edge locations from CloudFront', 'Both use the same AWS edge network.'],
    ],
  },
  {
    q: 'A data project needs a database without a fixed schema. Which service fits?',
    domain: TECH,
    right: [['Amazon DynamoDB', 'It is a NoSQL key-value and document database. Items in one table can have different attributes.']],
    wrong: [
      ['Amazon RDS', 'It runs relational databases, which need a defined schema.'],
      ['Amazon Aurora', 'It is a relational database that works with MySQL and PostgreSQL tools.'],
      ['Amazon Redshift', 'It is a data warehouse with defined tables.'],
    ],
  },
  {
    q: 'Testers need to try an app on many real phones with different OS versions. Which service helps?',
    domain: TECH,
    right: [['AWS Device Farm', 'It runs tests on real phones, tablets and browsers, and gives videos and logs.']],
    wrong: [
      ['AWS CodePipeline', 'It automates build, test and release steps. It has no devices.'],
      ['AWS Elastic Beanstalk', 'It deploys and runs web applications.'],
      ['AWS Mobile Farm', 'There is no AWS service with this name.'],
    ],
  },
  {
    q: 'What is the easiest way to host a static website on AWS?',
    domain: TECH,
    right: [['Amazon S3', 'Turn on static website hosting, upload the files and allow read access. There is no server.']],
    wrong: [
      ['Amazon EFS', 'It must be mounted on a server that runs a web server.'],
      ['AWS Storage Gateway', 'It links on-premises systems to AWS storage.'],
      ['S3 Glacier Deep Archive', 'Reading a file takes hours, so it cannot serve a website.'],
    ],
  },
  {
    q: 'Which of these is a perspective of the AWS Cloud Adoption Framework (CAF)?',
    domain: CONCEPTS,
    right: [['Business', 'The six perspectives are Business, People, Governance, Platform, Security and Operations.']],
    wrong: [
      ['Architecture', 'It is not one of the six perspectives.'],
      ['Process', 'It is a transformation domain in CAF, not a perspective.'],
      ['Product', 'It is a transformation domain in CAF, not a perspective.'],
    ],
  },
  {
    q: 'How do you run a setup script when an EC2 instance starts for the first time?',
    domain: TECH,
    right: [['EC2 user data', 'You give the script at launch, and it runs at the first start, for example to install a web server.']],
    wrong: [
      ['EC2 instance metadata', 'It is information about the running instance, such as its ID and IP address.'],
      ['EC2 configuration data', 'There is no feature with this name.'],
      ['EC2 AMI data', 'There is no feature with this name. An AMI is the image used to launch the instance.'],
    ],
  },
  {
    q: 'Which service points out EBS volumes that are unattached or hardly used?',
    domain: BILLING,
    right: [['AWS Trusted Advisor', 'Its cost checks list idle and underused resources.']],
    wrong: [
      ['AWS Config', 'It tracks setting changes and compliance.'],
      ['Amazon Inspector', 'It looks for security vulnerabilities.'],
      ['Amazon CloudWatch', 'It collects metrics, but it does not give you a ready list of unused volumes.'],
    ],
  },
  {
    q: 'A company wants the lowest EC2 cost. Which two choices are right?',
    domain: BILLING,
    right: [
      ['Reserved Instances for steady use over one year', 'You commit to one or three years and get a large discount.'],
      ['Spot Instances for jobs that can be interrupted', 'Spare capacity is sold up to 90% cheaper.'],
    ],
    wrong: [
      ['On-Demand for steady use over one year', 'It works, but it costs more than a reservation.'],
      ['On-Demand for jobs that can be interrupted', 'Spot is much cheaper for these jobs.'],
      ['Reserved Instances for jobs that can be interrupted', 'You would pay for a full year for a short job.'],
    ],
    note: 'Savings Plans are another way to get a discount for a one or three year commitment, with more flexibility.',
  },
  {
    q: 'How can you connect to an EC2 Linux server from the browser on any computer?',
    domain: CONCEPTS,
    right: [['EC2 Instance Connect', 'It opens an SSH session in the AWS console. IAM controls access, and CloudTrail logs it.']],
    wrong: [
      ['SSH client', 'It works on all systems, but it is a terminal program, not a browser client.'],
      ['PuTTY', 'It is a desktop program that you install.'],
      ['AWS Direct Connect', 'It is a private network line, not a way to log in to a server.'],
    ],
  },
  {
    q: 'A media company wants to turn English subtitles into Spanish. Which service does this?',
    domain: TECH,
    right: [['Amazon Translate', 'It translates text from one language to another.']],
    wrong: [
      ['Amazon Transcribe', 'It turns speech into text.'],
      ['Amazon Polly', 'It turns text into speech.'],
      ['Amazon Rekognition', 'It finds objects, faces and text in images and videos.'],
    ],
  },
  {
    q: 'What makes sure your app always has the right number of EC2 instances for the traffic?',
    domain: CONCEPTS,
    right: [['Amazon EC2 Auto Scaling', 'It adds instances when demand rises and removes them when it falls, between your minimum and maximum.']],
    wrong: [
      ['Multi-AZ deployment', 'It protects against the loss of a zone. It does not change capacity with demand.'],
      ['Application Load Balancer', 'It shares traffic between instances but does not add any.'],
      ['Network Load Balancer', 'It shares TCP and UDP traffic but does not add instances.'],
    ],
  },
  {
    q: 'Which two services together can alert you when the root user signs in?',
    domain: SECURITY,
    right: [
      ['Amazon CloudWatch', 'A rule or alarm notices the root sign-in event.'],
      ['Amazon SNS', 'It sends the message by email or SMS.'],
    ],
    wrong: [
      ['Amazon SQS', 'It is a queue between software parts. It does not send email to people.'],
      ['AWS Step Functions', 'It runs workflows with many steps.'],
      ['AWS Lambda', 'It could run custom code, but it is not needed here.'],
    ],
    note: 'CloudWatch Events is now called Amazon EventBridge.',
  },
  {
    q: 'Which of these is an AWS container service?',
    domain: TECH,
    right: [['AWS Fargate', 'It runs containers for ECS and EKS without servers to manage.']],
    wrong: [
      ['Amazon SageMaker', 'It is for building and training machine learning models.'],
      ['Amazon SNS', 'It sends messages and notifications.'],
      ['AWS Elastic Beanstalk', 'It is a platform for deploying web apps.'],
    ],
  },
  {
    q: 'Which tool shows your past AWS costs in charts and also forecasts future costs?',
    domain: BILLING,
    right: [['AWS Cost Explorer', 'It shows cost and usage over time and can draw a forecast.']],
    wrong: [
      ['AWS Budgets', 'Its job is to alert you when real or forecast cost passes a limit you set.'],
      ['AWS Pricing Calculator', 'It estimates the price of a new design, not your account\'s future bill.'],
      ['AWS Cost and Usage Report', 'It gives detailed raw data, with no forecast.'],
    ],
  },
  {
    q: 'Which service alerts you when your Reserved Instances are not used enough?',
    domain: BILLING,
    right: [['AWS Budgets', 'You create a utilization budget, and it alerts you when use falls below your limit.']],
    wrong: [
      ['AWS Cost Explorer', 'It has reports on reservation use, but it is for analysis, not for this alert.'],
      ['AWS Trusted Advisor', 'It gives advice. It does not watch a limit that you set for reservation use.'],
      ['AWS Systems Manager', 'It manages servers, not costs.'],
    ],
  },
  {
    q: 'After moving to AWS, which cost does the company still have to handle itself?',
    domain: CONCEPTS,
    right: [['Licences for its application software', 'The software you choose to run, and the staff who run it, are still your cost.']],
    wrong: [
      ['Electricity for the servers', 'AWS pays for the power.'],
      ['Buying server hardware', 'AWS buys and replaces the hardware.'],
      ['Guards and locks at the data center', 'AWS pays for physical security.'],
    ],
  },
  {
    q: 'For IAM, which two tasks are the customer\'s responsibility?',
    domain: SECURITY,
    right: [
      ['Turning on MFA for all accounts', 'AWS offers MFA, but you must turn it on.'],
      ['Reviewing access patterns and permissions', 'You check who has access and remove what is not needed.'],
    ],
    wrong: [
      ['Securing the global network', 'AWS runs and protects its network.'],
      ['Checking the underlying software for vulnerabilities', 'AWS looks after the software that runs IAM.'],
      ['Validating compliance of the underlying infrastructure', 'AWS does this. You can read the reports in AWS Artifact.'],
    ],
  },
  {
    q: 'Which two security problems can Trusted Advisor warn you about?',
    domain: SECURITY,
    right: [
      ['S3 buckets that allow public access', 'Open buckets are one of its security checks.'],
      ['CloudTrail logging that is turned off', 'Without it you have no lasting record of who did what.'],
    ],
    wrong: [
      ['S3 objects without tags', 'Tags are optional and are not a security problem.'],
      ['Users who share their password with others', 'AWS cannot see this. It is your job to prevent it.'],
      ['S3 Glacier data without encryption', 'Glacier data is always encrypted by default.'],
    ],
  },
  {
    q: 'How should an EC2 instance get permission to read a DynamoDB table?',
    domain: SECURITY,
    right: [['IAM role', 'The role gives the instance temporary credentials that change automatically. No key is stored on the server.']],
    wrong: [
      ['IAM user access keys', 'They are long-term keys and can leak if stored on a server.'],
      ['Amazon Cognito', 'It handles sign-in for users of web and mobile apps.'],
      ['AWS KMS', 'It manages encryption keys, not access to tables.'],
    ],
  },
  {
    q: 'What can you do with AWS Marketplace?',
    domain: BILLING,
    right: [
      ['Buy software that comes ready in an AMI', 'Sellers offer machine images with their software already installed.'],
      ['Sell your SaaS product to AWS customers', 'Software companies can list and sell their products there.'],
    ],
    wrong: [
      ['Buy compliance reports from other companies', 'AWS compliance reports are free in AWS Artifact.'],
      ['Buy standard Reserved Instances from AWS', 'You buy them in the EC2 console.'],
      ['Order a Direct Connect line', 'You order it in the Direct Connect console.'],
    ],
  },
  {
    q: 'How is Amazon EC2 different from traditional hosting?',
    domain: TECH,
    right: [
      ['You can start and stop servers whenever you need', 'A new server is ready in minutes, and you can end it at any time.'],
      ['Capacity can grow or shrink with your needs', 'You can change the number and size of servers.'],
    ],
    wrong: [
      ['You get a fixed server for a fixed monthly price', 'That is traditional hosting. With EC2 you pay for what you use.'],
      ['You risk buying too much capacity', 'That is the risk when you must buy hardware first.'],
      ['Similar users share one server\'s resources to cut costs', 'That is shared hosting. Your EC2 instance has its own allocated resources.'],
    ],
  },
  {
    q: 'Which two resources can AWS Shield Advanced protect against DDoS attacks?',
    domain: SECURITY,
    right: [
      ['Amazon EC2', 'It protects EC2 through its Elastic IP address.'],
      ['Amazon CloudFront', 'CloudFront distributions are supported.'],
    ],
    wrong: [
      ['Amazon S3', 'You cannot add a bucket directly. Put CloudFront in front of it.'],
      ['AWS Elastic Beanstalk', 'You protect the load balancer it creates, not Beanstalk itself.'],
      ['AWS IAM', 'IAM is not a supported resource.'],
    ],
    note: 'It also covers Elastic Load Balancing, Route 53 and Global Accelerator. Shield Standard is free and on for everyone.',
  },
  {
    q: 'Which EC2 option is most cost-effective for short, spiky and critical work?',
    domain: BILLING,
    right: [['On-Demand Instances', 'There is no commitment, and AWS does not take them back, so they suit short critical work.']],
    wrong: [
      ['Spot Instances', 'They are cheaper but can be interrupted, which is not safe for critical work.'],
      ['Reserved Instances', 'They need a one or three year commitment.'],
      ['Dedicated Hosts', 'You pay for a whole physical server, which costs more.'],
    ],
  },
  {
    q: 'Which two are best practices for the AWS root user?',
    domain: SECURITY,
    right: [
      ['Turn on MFA for the root user', 'A stolen password alone is then not enough to sign in.'],
      ['Use a separate admin identity for daily work', 'Keep the root user only for the few tasks that need it.'],
    ],
    wrong: [
      ['Keep root access keys in an encrypted S3 file', 'The best practice is to have no root access keys at all.'],
      ['Share root access keys with other admins', 'Root keys have full power and must never be shared.'],
      ['Turn off MFA in case the device is lost', 'You can register more than one MFA device and recover access.'],
    ],
    note: 'For people, AWS now recommends IAM Identity Center with temporary credentials.',
  },
  {
    q: 'Which statement about Amazon RDS is correct?',
    domain: TECH,
    right: [['Read replicas and Multi-AZ can both help in disaster recovery', 'A replica in another Region can be promoted, and Multi-AZ fails over to another zone.']],
    wrong: [
      ['Read replicas are only for recovery, and Multi-AZ is only for faster reads', 'It is the wrong way round: the main use of read replicas is faster reads.'],
      ['Read replicas are only for faster reads, and Multi-AZ is the only recovery option', 'A replica in another Region also helps with recovery.'],
      ['Read replicas and Multi-AZ with one standby both make reads faster', 'A single standby does not serve reads.'],
    ],
    note: 'A Multi-AZ cluster with two readable standbys can serve reads.',
  },
  {
    q: 'What is included in every AWS Support plan, even the free one?',
    domain: BILLING,
    right: [['AWS Health Dashboard for your account', 'It tells every customer about AWS events that affect their resources.']],
    wrong: [
      ['All Trusted Advisor checks', 'The free plan has only the core checks.'],
      ['Unlimited technical support cases for unlimited contacts', 'You need a paid plan.'],
      ['Help with third-party software', 'You need a paid plan at Business level or higher.'],
    ],
  },
  {
    q: 'A bank must keep all customer data in S3 private at all times. What is the most efficient solution?',
    domain: SECURITY,
    right: [['Turn on S3 Block Public Access', 'It overrides any policy or ACL that would make data public. You can set it for the whole account.']],
    wrong: [
      ['Ask a committee to review every object', 'It is slow and people miss things.'],
      ['Use CloudWatch to keep the data private', 'CloudWatch monitors. It does not block access.'],
      ['Run a Lambda function to fix each uploaded object', 'It could work, but it is extra code for something S3 already does.'],
    ],
  },
  {
    q: 'Which service can raise a billing alarm on your estimated AWS charges?',
    domain: BILLING,
    right: [['Amazon CloudWatch', 'It has a metric for estimated charges. An alarm on it can send a message through SNS.']],
    wrong: [
      ['AWS Cost Explorer', 'It is for looking at and analysing costs.'],
      ['AWS CloudTrail', 'It records API activity, not charges.'],
      ['AWS Organizations', 'It combines the bills of many accounts but has no alarms.'],
    ],
    note: 'CloudWatch billing alarms look at actual charges only. AWS Budgets can also alert on forecast charges.',
  },
]
