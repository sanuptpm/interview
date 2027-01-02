import { BILLING, CONCEPTS, SECURITY, TECH } from './domains.js'

export default [
  {
    q: 'Which two can connect your on-premises network to AWS?',
    domain: SECURITY,
    right: [
      ['AWS VPN', 'It makes an encrypted tunnel over the internet.'],
      ['AWS Direct Connect', 'It is a private, dedicated line.'],
    ],
    wrong: [
      ['Amazon Route 53', 'It is a DNS service.'],
      ['Amazon VPC', 'It is the network inside AWS. You still need a link to reach it.'],
      ['Internet gateway', 'It connects a VPC to the internet, not to your own network.'],
    ],
  },
  {
    q: 'Which statement about AWS Auto Scaling is WRONG?',
    domain: TECH,
    right: [['It turns on AWS Shield when a DDoS attack starts', 'This is wrong: Auto Scaling only changes the number of resources.']],
    wrong: [
      ['It adds instances when demand rises and removes them when it falls', 'This is true.'],
      ['It adds new instances to the load balancer', 'This is true.'],
      ['It removes unhealthy instances', 'This is true: it also starts new ones in their place.'],
    ],
  },
  {
    q: 'Where do a security group and a network ACL work?',
    domain: TECH,
    right: [['Security group: instance level. Network ACL: subnet level', 'The security group protects one instance. The network ACL protects the whole subnet.']],
    wrong: [
      ['Security group: VPC level. Network ACL: zone level', 'Neither works at these levels.'],
      ['Security group: zone level. Network ACL: VPC level', 'Neither works at these levels.'],
      ['Security group: subnet level. Network ACL: instance level', 'This is the wrong way round.'],
    ],
  },
  {
    q: 'Windows apps need a managed, fast shared file system. Which service fits?',
    domain: TECH,
    right: [['Amazon FSx for Windows File Server', 'It is a managed Windows file system that uses the SMB protocol.']],
    wrong: [
      ['Amazon FSx for Lustre', 'It is for high-performance computing on Linux.'],
      ['Amazon EBS', 'It is a disk for an instance, not a shared file system.'],
      ['Amazon EFS', 'It uses NFS and is made for Linux.'],
    ],
  },
  {
    q: 'Admins need a shell on EC2 instances without opening ports or using public IP addresses. What should they use?',
    domain: TECH,
    right: [['Systems Manager Session Manager', 'It opens a shell in the browser or CLI through an agent, so no inbound port is needed.']],
    wrong: [
      ['Amazon Route 53', 'It is a DNS service.'],
      ['Amazon Inspector', 'It scans for vulnerabilities.'],
      ['EC2 Instance Connect', 'It uses SSH, so port 22 must be open.'],
    ],
  },
  {
    q: 'Which security task on EC2 belongs to the customer?',
    domain: SECURITY,
    right: [['Patching the guest operating system', 'On EC2 you control the OS, so you patch it.']],
    wrong: [
      ['Managing Availability Zones', 'AWS does this.'],
      ['Fixing faults in the AWS infrastructure', 'AWS does this.'],
      ['Configuring the global network of AWS', 'AWS does this.'],
    ],
  },
  {
    q: 'Which two services are global, not regional?',
    domain: TECH,
    right: [
      ['IAM', 'Users and roles work in all Regions.'],
      ['Amazon CloudFront', 'It uses edge locations all over the world.'],
    ],
    wrong: [
      ['Amazon EC2', 'You choose a Region for each instance.'],
      ['Amazon RDS', 'You choose a Region for each database.'],
      ['Amazon S3', 'Bucket names are global, but each bucket is in one Region.'],
    ],
  },
  {
    q: 'Which service is an example of Software as a Service (SaaS)?',
    domain: CONCEPTS,
    right: [['Amazon Rekognition', 'You send a picture and get an answer. You manage nothing.']],
    wrong: [
      ['Elastic Load Balancing', 'It is a part that you use to build your own system.'],
      ['AWS Elastic Beanstalk', 'It is a platform for your app, so it is PaaS.'],
      ['Amazon EC2', 'It is a virtual server, so it is IaaS.'],
    ],
  },
  {
    q: 'A shop wants to store results from its recommendation engine at any scale with the least work. Which service fits?',
    domain: TECH,
    right: [['Amazon DynamoDB', 'It is serverless, fast and scales by itself.']],
    wrong: [
      ['Amazon Neptune', 'It is a graph database, and you still choose its capacity. Simple results do not need it.'],
      ['Amazon RDS', 'You choose instance sizes and plan the scaling.'],
      ['Amazon S3', 'It is object storage, not a database.'],
    ],
  },
  {
    q: 'How do a VPC and a subnet relate to Availability Zones?',
    domain: TECH,
    right: [['A VPC covers all zones in the Region; a subnet is in one zone', 'So you create subnets in two or more zones for high availability.']],
    wrong: [
      ['Both cover all zones in the Region', 'A subnet cannot cover more than one zone.'],
      ['Both are in only one zone', 'A VPC covers the whole Region.'],
      ['A subnet covers all zones; a VPC is in one zone', 'This is the wrong way round.'],
    ],
  },
  {
    q: 'For which two groups does AWS Compute Optimizer give advice?',
    domain: TECH,
    right: [
      ['EBS volumes and Lambda functions', 'It suggests better volume settings and Lambda memory sizes.'],
      ['EC2 instances and EC2 Auto Scaling groups', 'It suggests better instance types.'],
    ],
    wrong: [
      ['Lambda functions and S3 buckets', 'S3 is not covered. Use S3 Storage Lens for S3.'],
      ['EFS file systems and Lambda functions', 'EFS is not covered.'],
      ['EC2 instances and EFS file systems', 'EFS is not covered.'],
    ],
    note: 'It also covers ECS services on Fargate and RDS databases.',
  },
  {
    q: 'Which support plan gives you your own designated Technical Account Manager (TAM)?',
    domain: BILLING,
    right: [['Enterprise Support', 'One named TAM knows your account and gives advice.']],
    wrong: [
      ['Enterprise On-Ramp', 'It gave access to a pool of TAMs, not one of your own.'],
      ['Developer', 'It had no TAM.'],
      ['Business', 'It had no TAM.'],
    ],
    note: 'Enterprise On-Ramp, Developer and Business ended on 1 January 2027.',
  },
  {
    q: 'Which Route 53 policy sends each user to the AWS Region that answers fastest?',
    domain: TECH,
    right: [['Latency-based routing', 'It compares the delay from the user to each Region and picks the lowest.']],
    wrong: [
      ['Simple routing', 'It is for one resource and does not compare speed.'],
      ['Weighted routing', 'It shares traffic by numbers that you set.'],
      ['Failover routing', 'It is for a main resource and a backup.'],
    ],
  },
  {
    q: 'Which service runs big data jobs on Hadoop clusters?',
    domain: TECH,
    right: [['Amazon EMR', 'It is a managed service for Hadoop, Spark and similar tools.']],
    wrong: [
      ['AWS Step Functions', 'It controls the steps of a workflow.'],
      ['AWS Batch', 'It runs batch jobs in containers but does not manage Hadoop.'],
      ['Amazon EC2', 'You could install Hadoop yourself, but it is much more work.'],
    ],
  },
  {
    q: 'A company is planning its move to AWS. Which two can help it find the right services and solutions?',
    domain: SECURITY,
    right: [
      ['AWS Service Catalog', 'It keeps a list of approved AWS products that teams can choose from.'],
      ['AWS Partner Network', 'Partners help you to design and build the solution.'],
    ],
    wrong: [
      ['Amazon CloudWatch', 'It watches resources that already exist.'],
      ['AWS Organizations', 'It manages accounts.'],
      ['AWS CloudTrail', 'It records API calls.'],
    ],
  },
  {
    q: 'Thumbnails are rarely used, must open at once and can be made again if lost. Which S3 class is the cheapest fit?',
    domain: TECH,
    right: [['S3 One Zone-IA', 'It keeps data in one zone, so it costs less. Losing the data is not a problem here.']],
    wrong: [
      ['S3 Glacier Flexible Retrieval', 'You wait minutes or hours for the data.'],
      ['S3 Standard', 'It costs more and is for data used often.'],
      ['S3 Standard-IA', 'It is fast, but it costs more because it keeps data in three or more zones.'],
    ],
  },
  {
    q: 'How does AWS charge for data moving in and out of a Region?',
    domain: BILLING,
    right: [['Only data going out is charged', 'Data from the internet into AWS is free. Data out has a price for each GB.']],
    wrong: [
      ['Both directions are charged', 'Data in is free.'],
      ['Only data coming in is charged', 'This is the wrong way round.'],
      ['Neither direction is charged', 'Data out costs money after the free amount.'],
    ],
  },
  {
    q: 'Which service keeps a history of how the settings of each resource changed?',
    domain: SECURITY,
    right: [['AWS Config', 'It records each change of configuration and how resources are related.']],
    wrong: [
      ['AWS CloudFormation', 'It creates resources from templates.'],
      ['AWS Service Catalog', 'It is a list of approved products.'],
      ['AWS CloudTrail', 'It shows who made a call, not the full configuration over time.'],
    ],
  },
  {
    q: 'Older support plans: which was the cheapest with phone support 24 hours a day?',
    domain: BILLING,
    right: [['Business', 'It was the lowest plan with 24/7 phone, chat and web support.']],
    wrong: [
      ['Developer', 'It had only web cases in business hours.'],
      ['Enterprise', 'It has 24/7 phone support but costs much more.'],
      ['Enterprise On-Ramp', 'It had 24/7 phone support but cost more.'],
    ],
    note: 'Today the cheapest plan with 24/7 support is Business Support+.',
  },
  {
    q: 'What is the ability to get resources when you need them and release them when you do not?',
    domain: CONCEPTS,
    right: [['Elasticity', 'Like elastic, the system stretches and shrinks with demand.']],
    wrong: [
      ['Resiliency', 'This means recovering from failure.'],
      ['Reliability', 'This means working correctly when expected.'],
      ['Durability', 'This means that data is not lost.'],
    ],
  },
  {
    q: 'A game company wants to block players from some countries. Which service can do this?',
    domain: TECH,
    right: [['AWS WAF', 'It has a geographic match rule that blocks requests by country.']],
    wrong: [
      ['Security group', 'It works with IP ranges and ports, not countries.'],
      ['Amazon CloudWatch', 'It watches but does not block.'],
      ['AWS Shield', 'It protects against DDoS attacks.'],
    ],
    note: 'CloudFront also has a geographic restriction setting.',
  },
  {
    q: 'An app uses a standard message broker such as RabbitMQ. How can it move to AWS with few changes?',
    domain: TECH,
    right: [['Amazon MQ', 'It is a managed broker for ActiveMQ and RabbitMQ, so the app keeps its protocols.']],
    wrong: [
      ['Amazon Kinesis Data Streams', 'It is for streaming data and needs new code.'],
      ['Amazon SQS', 'It is a good queue, but the app must use its API.'],
      ['Amazon SNS', 'It is for notifications, and the app must use its API.'],
    ],
    note: 'Moving an existing broker: Amazon MQ. Building a new app: SQS and SNS.',
  },
  {
    q: 'You want an email when EC2 CPU use goes above 80%. Which two services do you need?',
    domain: TECH,
    right: [
      ['Amazon SNS', 'It sends the email.'],
      ['Amazon CloudWatch', 'It measures CPU use and raises the alarm.'],
    ],
    wrong: [
      ['AWS Lambda', 'No code is needed for this.'],
      ['AWS CloudTrail', 'It records API calls, not CPU use.'],
      ['Amazon SQS', 'It is a queue and cannot send email.'],
    ],
  },
  {
    q: 'In which AWS CAF phase do you show how the cloud will help your business results?',
    domain: CONCEPTS,
    right: [['Envision', 'This first phase links cloud plans to business goals.']],
    wrong: [
      ['Scale', 'Here you grow what worked in the pilot.'],
      ['Launch', 'Here you run pilot projects in production.'],
      ['Align', 'Here you find gaps in skills and processes.'],
    ],
    note: 'The order is Envision, Align, Launch, Scale.',
  },
  {
    q: 'A game needs very low delay for players in certain large cities. Which option puts AWS compute and storage near them?',
    domain: TECH,
    right: [['AWS Local Zones', 'They place EC2, EBS and other services close to large cities.']],
    wrong: [
      ['Edge locations', 'They cache content and do not run your game servers.'],
      ['AWS Direct Connect', 'It links a company site to AWS, not players.'],
      ['AWS Wavelength', 'It is for devices on 5G mobile networks.'],
    ],
  },
  {
    q: 'What is a Multi-AZ deployment an example of?',
    domain: CONCEPTS,
    right: [['High availability', 'If one zone fails, the system continues in another.']],
    wrong: [
      ['Scaling up', 'This means a bigger server.'],
      ['Scaling out', 'This means more servers for more load.'],
      ['Performance efficiency', 'Multi-AZ is for staying online, not for speed.'],
    ],
  },
  {
    q: 'Where can anyone see the general status of all AWS services in all Regions?',
    domain: CONCEPTS,
    right: [['AWS Health Dashboard: service health', 'It is the public status page for all services.']],
    wrong: [
      ['AWS Health Dashboard: your account health', 'It shows only events that touch your own resources.'],
      ['AWS CloudFormation', 'It creates resources.'],
      ['Amazon CloudWatch', 'It watches your own resources.'],
    ],
  },
  {
    q: 'For Amazon RDS, which task belongs to the customer?',
    domain: SECURITY,
    right: [['Choosing to encrypt the database', 'It is your data, so you decide on encryption.']],
    wrong: [
      ['Patching the operating system', 'AWS does this for RDS.'],
      ['Patching the database software', 'AWS does this. You only choose the time.'],
      ['Looking after the hardware', 'AWS does this.'],
    ],
  },
  {
    q: 'Which gateway types does AWS Storage Gateway have?',
    domain: TECH,
    right: [['File, Volume and Tape', 'File for shared files, Volume for disks, and Tape for backup software.']],
    wrong: [
      ['Object, Volume and Tape', 'There is no Object Gateway. File Gateway stores files as S3 objects.'],
      ['File, Block and Tape', 'The block type is called Volume Gateway.'],
      ['File, Block and Object', 'Block and Object are not its names.'],
    ],
  },
  {
    q: 'Which service warns you when your AWS cost goes above the amount you planned?',
    domain: BILLING,
    right: [['AWS Budgets', 'You set an amount, and it alerts you on real or forecast cost.']],
    wrong: [
      ['AWS Organizations', 'It manages accounts and joins bills.'],
      ['AWS Cost Explorer', 'It is for looking at cost, not for budget alerts.'],
      ['AWS Pricing Calculator', 'It estimates cost before you build.'],
    ],
  },
  {
    q: 'A rule says encryption must use a hardware device that only you control. Which service meets this?',
    domain: SECURITY,
    right: [['AWS CloudHSM', 'It gives you your own hardware security module in the cloud.']],
    wrong: [
      ['AWS KMS', 'It also uses HSMs, but AWS manages them and shares them between customers.'],
      ['AWS Secrets Manager', 'It stores secrets.'],
      ['AWS Trusted Advisor', 'It gives advice.'],
    ],
  },
  {
    q: 'Which service uses the AWS global network to make an app faster and more available for users worldwide, without caching?',
    domain: TECH,
    right: [['AWS Global Accelerator', 'Users enter the AWS network near them and are sent to the best healthy endpoint.']],
    wrong: [
      ['Amazon CloudFront', 'Its main job is caching content.'],
      ['Amazon Route 53', 'It answers DNS questions but does not carry the traffic.'],
      ['Elastic Load Balancing', 'It shares traffic inside one Region.'],
    ],
  },
  {
    q: 'What are the three main things you pay for on AWS?',
    domain: TECH,
    right: [['Compute, storage and data going out', 'Most of a bill comes from these three.']],
    wrong: [
      ['Compute, databases and data going out', 'Storage is the basic cost, not databases.'],
      ['Compute, databases and data coming in', 'Data coming in is free.'],
      ['Compute, storage and data coming in', 'Data coming in is free.'],
    ],
  },
  {
    q: 'Which security task is done by AWS, not by you?',
    domain: SECURITY,
    right: [['Managing edge locations', 'They are physical sites owned by AWS.']],
    wrong: [
      ['Choosing server-side encryption', 'You choose how your data is encrypted.'],
      ['Managing users and permissions', 'You do this in IAM.'],
      ['Looking after customer data', 'Your data is always your responsibility.'],
    ],
  },
  {
    q: 'Data is in S3 and a team wants to query it with SQL with very little setup. Which service fits?',
    domain: TECH,
    right: [['Amazon Athena', 'It runs SQL directly on files in S3. There are no servers, and you pay for each query.']],
    wrong: [
      ['Amazon DynamoDB', 'It is a NoSQL database, and you would have to load the data.'],
      ['Amazon Aurora', 'You would have to load the data into a database first.'],
      ['Amazon Redshift', 'It is powerful, but it needs more setup.'],
    ],
  },
  {
    q: 'A company has one AWS account for each department and wants one bill and one payment method. What should it use?',
    domain: BILLING,
    right: [['AWS Organizations', 'Consolidated billing joins the cost of all accounts in one bill.']],
    wrong: [
      ['AWS Secrets Manager', 'It stores secrets.'],
      ['AWS Budgets', 'It sends cost alerts.'],
      ['AWS Cost Explorer', 'It shows cost in charts.'],
    ],
  },
  {
    q: 'A shop wants to check its EC2 apps for weaknesses and unwanted network exposure. Which service fits?',
    domain: SECURITY,
    right: [['Amazon Inspector', 'It finds software vulnerabilities and open network paths.']],
    wrong: [
      ['AWS Secrets Manager', 'It stores secrets.'],
      ['AWS Trusted Advisor', 'It checks the account, not the software on a server.'],
      ['AWS CloudHSM', 'It is hardware for encryption keys.'],
    ],
  },
  {
    q: 'Which tool compares your AWS resources with best practices for cost, security and performance and tells you what to improve?',
    domain: CONCEPTS,
    right: [['AWS Trusted Advisor', 'It checks your account automatically and lists improvements.']],
    wrong: [
      ['AWS Cost Explorer', 'It covers only cost.'],
      ['Amazon Inspector', 'It covers only vulnerabilities.'],
      ['Amazon CloudWatch', 'It shows metrics but gives no best practice advice.'],
    ],
  },
  {
    q: 'A company runs some systems in its own data center and some on AWS. What is this model called?',
    domain: CONCEPTS,
    right: [['Hybrid', 'Hybrid means on-premises and cloud working together.']],
    wrong: [
      ['Private', 'This means everything runs on your own infrastructure.'],
      ['Mixed', 'This is not an official name.'],
      ['Cloud', 'This means everything runs in the cloud.'],
    ],
  },
  {
    q: 'Where do you store and manage Docker images on AWS?',
    domain: TECH,
    right: [['Amazon ECR', 'It is the AWS registry for container images.']],
    wrong: [
      ['AWS Lambda', 'It runs code.'],
      ['Amazon EC2', 'It is a virtual server.'],
      ['Amazon ECS', 'It runs containers. The images are stored in ECR.'],
    ],
  },
  {
    q: 'You want to run containers without patching or scaling any servers. What should you choose?',
    domain: TECH,
    right: [['Amazon ECS with Fargate', 'Fargate runs the containers, and you never see a server.']],
    wrong: [
      ['Amazon ECS with EC2', 'You still manage the EC2 servers.'],
      ['Amazon EC2', 'You manage everything yourself.'],
      ['AWS Lambda', 'It is for short functions, not for running long container apps.'],
    ],
  },
  {
    q: 'Which two are examples of horizontal scaling?',
    domain: CONCEPTS,
    right: [
      ['A load balancer with many instances', 'Work is shared between more servers.'],
      ['RDS read replicas', 'More database copies share the reads.'],
    ],
    wrong: [
      ['Changing an EC2 instance to a bigger type', 'This is vertical scaling.'],
      ['Putting a faster CPU in a computer', 'This is vertical scaling.'],
      ['Giving a database more CPU and RAM', 'This is vertical scaling.'],
    ],
  },
  {
    q: 'Which service is the base for controlling who can use your AWS resources?',
    domain: CONCEPTS,
    right: [['AWS IAM', 'It decides who can sign in and what each person or service can do.']],
    wrong: [
      ['Amazon CloudWatch', 'It is for monitoring.'],
      ['AWS WAF', 'It protects only web apps.'],
      ['AWS Shield', 'It protects only against DDoS attacks.'],
    ],
  },
  {
    q: 'Where can you find, buy and start using software from other companies on AWS?',
    domain: TECH,
    right: [['AWS Marketplace', 'It is an online shop for software that runs on AWS.']],
    wrong: [
      ['AWS CloudFormation', 'It creates resources from templates.'],
      ['AWS Systems Manager', 'It manages servers.'],
      ['AWS Config', 'It records configuration.'],
    ],
  },
  {
    q: 'Which document lists what you are not allowed to do with AWS?',
    domain: CONCEPTS,
    right: [['AWS Acceptable Use Policy', 'It lists forbidden uses, such as attacks and spam.']],
    wrong: [
      ['AWS Trusted Advisor', 'It is a tool, not a policy.'],
      ['AWS Applicable Use Policy', 'This name does not exist.'],
      ['AWS Fair Use Policy', 'This name does not exist.'],
    ],
  },
  {
    q: 'Which three are ways to access and manage AWS services?',
    domain: TECH,
    right: [
      ['AWS Management Console', 'A website for working by hand.'],
      ['AWS CLI', 'Commands in a terminal.'],
      ['AWS SDKs', 'Libraries for your code.'],
    ],
    wrong: [
      ['AWS Secrets Manager', 'It only stores secrets.'],
      ['Amazon API Gateway', 'It is for building your own APIs.'],
    ],
  },
  {
    q: 'Which EC2 option has no commitment and no upfront payment, and is never interrupted by AWS?',
    domain: BILLING,
    right: [['On-Demand', 'You pay for the time you use and can stop whenever you want.']],
    wrong: [
      ['Reserved Instance', 'You commit to 1 or 3 years.'],
      ['Dedicated Host', 'It costs more and is for special licences or rules.'],
      ['Spot Instance', 'It is cheap, but AWS can interrupt it.'],
    ],
  },
  {
    q: 'A 5-minute backup job must run every Monday at 2 AM with no servers. Which two services do this?',
    domain: TECH,
    right: [
      ['Amazon EventBridge', 'It starts the job on a schedule.'],
      ['AWS Lambda', 'It runs the code. Five minutes is below its 15-minute limit.'],
    ],
    wrong: [
      ['AWS Systems Manager', 'It is mainly for managing servers.'],
      ['AWS Step Functions', 'It joins many steps. This job has only one.'],
      ['Amazon EC2', 'It is a server, so it is not serverless.'],
    ],
  },
  {
    q: 'Which two statements about AWS Lambda are true?',
    domain: TECH,
    right: [
      ['You pay only for the compute time you use', 'You also pay a small amount for each request. Idle time is free.'],
      ['You run code without managing servers', 'AWS handles servers, scaling and patches.'],
    ],
    wrong: [
      ['You can install a database on its operating system', 'You cannot install or keep software there.'],
      ['It manages large groups of Docker containers', 'ECS and EKS do this.'],
      ['You can control its operating system', 'You have no access to the OS.'],
    ],
  },
  {
    q: 'To which IAM identity do long-term access keys belong?',
    domain: SECURITY,
    right: [['IAM user', 'Each user can have up to two access keys.']],
    wrong: [
      ['IAM user group', 'A group only gives permissions to its users.'],
      ['IAM policy', 'A policy is a document with permissions.'],
      ['IAM role', 'A role gives temporary credentials, not long-term keys.'],
    ],
  },
  {
    q: 'EC2 instances in different zones must read, edit and share the same files. Which storage fits?',
    domain: TECH,
    right: [['Amazon EFS', 'It is a file system that instances in many zones can mount together.']],
    wrong: [
      ['Amazon EBS', 'A volume stays in one zone.'],
      ['EC2 instance store', 'It belongs to one instance.'],
      ['Amazon S3', 'It is object storage, so you replace a whole object instead of editing it.'],
    ],
  },
  {
    q: 'AWS has a problem. Where can you see if it affects your own resources?',
    domain: CONCEPTS,
    right: [['AWS Health Dashboard: your account health', 'It shows only events that matter to your account, with advice.']],
    wrong: [
      ['Amazon Inspector', 'It looks for vulnerabilities.'],
      ['AWS Health Dashboard: service health', 'It shows the general status for everybody, not your own resources.'],
      ['Amazon CloudWatch', 'It watches your metrics but does not explain AWS problems.'],
    ],
  },
  {
    q: 'Which database has a flexible schema and can store documents?',
    domain: TECH,
    right: [['Amazon DynamoDB', 'It is NoSQL and supports key-value and document data.']],
    wrong: [
      ['Amazon Redshift', 'It is a data warehouse with tables and a schema.'],
      ['Amazon RDS', 'It is relational and needs a schema.'],
      ['Amazon Aurora', 'It is relational and needs a schema.'],
    ],
  },
  {
    q: 'What is the main benefit of RDS Multi-AZ with one standby?',
    domain: TECH,
    right: [['Better availability', 'If the main database fails, the standby takes over automatically.']],
    wrong: [
      ['Protection when a whole Region fails', 'Both copies are in the same Region.'],
      ['Faster reads', 'This standby does not serve reads. Use read replicas.'],
      ['Lower cost', 'It costs more because you run two databases.'],
    ],
  },
  {
    q: 'Which three help to protect against DDoS attacks?',
    domain: SECURITY,
    right: [
      ['AWS Shield', 'It is made for DDoS protection.'],
      ['AWS WAF', 'It can block or limit floods of web requests.'],
      ['CloudFront with Route 53', 'The large edge network absorbs traffic before it reaches your servers.'],
    ],
    wrong: [
      ['AWS CloudHSM', 'It stores encryption keys.'],
      ['Amazon Inspector', 'It looks for vulnerabilities.'],
    ],
  },
  {
    q: 'Which service keeps the amount of resources equal to demand, so you do not pay for idle ones?',
    domain: CONCEPTS,
    right: [['AWS Auto Scaling', 'It adds resources when demand rises and removes them when it falls.']],
    wrong: [
      ['AWS Cost Explorer', 'It shows cost but changes nothing.'],
      ['AWS Systems Manager', 'It runs and patches servers.'],
      ['AWS CloudFormation', 'It creates resources but does not follow demand.'],
    ],
  },
  {
    q: 'A developer wants to upload a PHP app and let AWS deploy it, but still be able to reach the operating system. What fits?',
    domain: TECH,
    right: [['AWS Elastic Beanstalk', 'It does the deployment, and you keep access to the EC2 servers.']],
    wrong: [
      ['AWS CloudFormation', 'You must describe every resource in a template.'],
      ['Amazon EC2', 'You must set up everything yourself.'],
      ['Amazon ECS', 'You must put the app in a container first.'],
    ],
  },
  {
    q: 'Which two services have no charge of their own?',
    domain: CONCEPTS,
    right: [
      ['IAM', 'Users, groups, roles and policies are free.'],
      ['AWS Auto Scaling', 'It is free. You pay only for the resources it starts.'],
    ],
    wrong: [
      ['Amazon S3', 'You pay for storage and requests after the free tier.'],
      ['Amazon EC2', 'You pay for running instances after the free tier.'],
      ['Amazon DynamoDB', 'It has a free amount, but you pay above it.'],
    ],
  },
  {
    q: 'Which service protects a web app from SQL injection and cross-site scripting?',
    domain: SECURITY,
    right: [['AWS WAF', 'It reads web requests and blocks those that match attack rules.']],
    wrong: [
      ['Amazon Inspector', 'It finds weaknesses but does not block requests.'],
      ['Amazon GuardDuty', 'It reports threats but does not filter web requests.'],
      ['Amazon CloudWatch', 'It is for monitoring.'],
    ],
  },
  {
    q: 'Which two statements about the AWS root user are correct?',
    domain: TECH,
    right: [
      ['You should turn on MFA for it', 'It has full power, so it needs a second proof.'],
      ['It signs in with the email and password used to open the account', 'These are the root user credentials.'],
    ],
    wrong: [
      ['You can limit it with an IAM policy', 'IAM policies cannot be attached to the root user.'],
      ['Its password can never be changed', 'You can change it.'],
      ['Managers who do admin work should share it', 'Never share it. Give each person their own access.'],
    ],
  },
  {
    q: 'What can Amazon Rekognition NOT do?',
    domain: TECH,
    right: [['Resize photos to make thumbnails', 'It understands images but does not edit them. Use Lambda with an image library.']],
    wrong: [
      ['Label objects in a photo', 'It can do this.'],
      ['Recognize a person in a photo', 'It can do this.'],
      ['Find text in a photo', 'It can do this.'],
    ],
  },
  {
    q: 'Which storage types are S3, EBS and EFS?',
    domain: TECH,
    right: [['S3: object, EBS: block, EFS: file', 'S3 stores objects, EBS works like a disk, and EFS is a shared file system.']],
    wrong: [
      ['S3: file, EBS: block, EFS: object', 'S3 and EFS are swapped.'],
      ['S3: block, EBS: object, EFS: file', 'S3 and EBS are swapped.'],
      ['S3: object, EBS: file, EFS: block', 'EBS and EFS are swapped.'],
    ],
  },
  {
    q: 'Which two are pillars of the Well-Architected Framework?',
    domain: CONCEPTS,
    right: [
      ['Reliability', 'It is about working correctly and recovering from failure.'],
      ['Cost Optimization', 'It is about avoiding costs that you do not need.'],
    ],
    wrong: [
      ['Availability', 'It is a part of reliability, not a pillar.'],
      ['Elasticity', 'It is a cloud feature, not a pillar.'],
      ['Scalability', 'It is a cloud feature, not a pillar.'],
    ],
    note: 'The six pillars: Operational Excellence, Security, Reliability, Performance Efficiency, Cost Optimization and Sustainability.',
  },
  {
    q: 'Which capability belongs to the Operations perspective of the AWS CAF?',
    domain: SECURITY,
    right: [['Performance and capacity management', 'Operations makes sure that services run well every day.']],
    wrong: [
      ['Application portfolio management', 'It belongs to the Governance perspective.'],
      ['Platform engineering', 'It belongs to the Platform perspective.'],
      ['Vulnerability management', 'It belongs to the Security perspective.'],
    ],
  },
  {
    q: 'Which service gives resizable servers with per-second billing and full access to the operating system?',
    domain: TECH,
    right: [['Amazon EC2', 'You choose the size, control the OS and pay by the second.']],
    wrong: [
      ['AWS Lambda', 'You have no access to the OS.'],
      ['Amazon Lightsail', 'It has simple fixed plans, not freely resizable capacity with per-second billing.'],
      ['Amazon ECS', 'It manages containers, not servers for you to log in to.'],
    ],
  },
]
