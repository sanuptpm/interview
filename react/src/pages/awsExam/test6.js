import { BILLING, CONCEPTS, SECURITY, TECH } from './domains.js'

export default [
  {
    q: 'Which two things should you think about when you choose an AWS Region?',
    domain: CONCEPTS,
    right: [
      ['Laws about where data must stay', 'Some data must be kept in a certain country.'],
      ['How close it is to your users', 'A near Region gives a faster answer.'],
    ],
    wrong: [
      ['Whether the Region has 5G', 'You do not need 5G to use AWS.'],
      ['Whether all its zones are within 100 km', 'This is true for every Region, so there is nothing to choose.'],
      ['Its "high availability index"', 'This index does not exist.'],
    ],
    note: 'Also check the price and whether the services you need are there.',
  },
  {
    q: 'Which two statements about Regions and Availability Zones are true?',
    domain: TECH,
    right: [
      ['All traffic between zones is encrypted', 'AWS does this for you.'],
      ['A Region has several separate zones in one geographic area', 'The zones are apart, so one problem does not stop them all.'],
    ],
    wrong: [
      ['Traffic between zones is not encrypted until you turn it on', 'It is always encrypted.'],
      ['A group of data centers is called a Region', 'A group of data centers is an Availability Zone.'],
      ['A zone is the area where AWS puts groups of data centers', 'This describes a Region.'],
    ],
  },
  {
    q: 'A game company needs very low delay for players on mobile networks. Which service fits best?',
    domain: TECH,
    right: [['AWS Wavelength', 'It puts AWS compute and storage inside the 5G networks of phone companies.']],
    wrong: [
      ['AWS Snowball', 'It is a device for moving data.'],
      ['AWS Snowball Edge', 'It is a device for remote places.'],
      ['AWS Outposts', 'It brings AWS to your own data center.'],
    ],
    note: 'Mobile 5G: Wavelength. Large cities: Local Zones. Your own building: Outposts.',
  },
  {
    q: 'Which pillar is about using computing resources efficiently, with the right types and sizes?',
    domain: CONCEPTS,
    right: [['Performance Efficiency', 'You pick the right resource and change it as needs change.']],
    wrong: [
      ['Operational Excellence', 'It is about running and improving systems.'],
      ['Cost Optimization', 'It is about money. The right size helps here too, but it is not the main answer.'],
      ['Reliability', 'It is about recovering from failure.'],
    ],
  },
  {
    q: 'A learning company wants a managed database for a knowledge graph. Which service fits?',
    domain: TECH,
    right: [['Amazon Neptune', 'It is a graph database, made for data with many connections.']],
    wrong: [
      ['Amazon DocumentDB', 'It stores JSON documents and works with MongoDB tools.'],
      ['Amazon RDS', 'It is relational and slow for deep connections.'],
      ['Amazon DynamoDB', 'It is for key-value and document data.'],
    ],
  },
  {
    q: 'Which of these is delivered globally, not from one Region?',
    domain: CONCEPTS,
    right: [['Amazon CloudFront', 'It serves content from edge locations around the world.']],
    wrong: [
      ['Amazon EFS', 'A file system is in one Region.'],
      ['An S3 bucket', 'The name is global, but the bucket is in one Region.'],
      ['Amazon WorkSpaces', 'Users can connect from anywhere, but each WorkSpace is created in one Region.'],
    ],
    note: 'Some practice tests give WorkSpaces as the answer because people can use it from anywhere. In fact you create WorkSpaces in a Region.',
  },
  {
    q: 'Which S3 class gives steady single-digit millisecond access for data that is used very often?',
    domain: TECH,
    right: [['S3 Express One Zone', 'It is the fastest S3 class and keeps data in one zone, close to your compute.']],
    wrong: [
      ['S3 Glacier Instant Retrieval', 'It is for data used about once every three months.'],
      ['S3 Standard', 'It is fast, but it does not promise single-digit milliseconds.'],
      ['S3 Standard-IA', 'It is for data that is used rarely.'],
    ],
  },
  {
    q: 'Employees start more resources through API calls than the plan allows. Which service can spot this unusual activity?',
    domain: SECURITY,
    right: [['AWS CloudTrail Insights', 'It learns the normal number of API calls and reports when there are far more.']],
    wrong: [
      ['Amazon Detective', 'It helps to study a security problem after it is found.'],
      ['AWS Config', 'It follows settings, not the number of API calls.'],
      ['AWS X-Ray', 'It traces requests inside an app.'],
    ],
  },
  {
    q: 'Which service connects IoT devices to AWS without any servers to manage?',
    domain: TECH,
    right: [['AWS IoT Core', 'It connects billions of devices and passes on their messages.']],
    wrong: [
      ['Amazon Connect', 'It is a call center service.'],
      ['AWS Control Tower', 'It sets up many AWS accounts.'],
      ['AWS IoT Gateway', 'There is no service with this name.'],
    ],
  },
  {
    q: 'Which two statements about AWS Elastic Beanstalk are true?',
    domain: TECH,
    right: [
      ['It is free; you pay only for the resources it uses', 'For example, EC2 and the load balancer.'],
      ['You can deploy apps without knowing the infrastructure', 'You upload the code, and it does the rest.'],
    ],
    wrong: [
      ['It does not support Docker', 'It supports Docker, and also Java, .NET, PHP, Python, Node.js and more.'],
      ['It cannot scale automatically', 'It sets up Auto Scaling for you.'],
      ['It is only for web apps', 'It also has worker environments for background jobs.'],
    ],
  },
  {
    q: 'Which service stores software packages for tools such as npm and Maven?',
    domain: TECH,
    right: [['AWS CodeArtifact', 'It is a private package repository for your dependencies.']],
    wrong: [
      ['AWS CodeStar', 'It was a tool for starting projects and has been closed.'],
      ['AWS CodeBuild', 'It builds and tests code.'],
      ['AWS CodeCommit', 'It stores source code in Git, not packages.'],
    ],
  },
  {
    q: 'An advertising platform must process streaming big data in real time. Which service fits?',
    domain: TECH,
    right: [['Amazon Kinesis Data Streams', 'It takes in large streams of data and lets apps read them within moments.']],
    wrong: [
      ['Amazon EMR', 'It is mainly for big data jobs on clusters.'],
      ['Amazon SQS', 'It is a queue for messages between apps, not for big data streams.'],
      ['Amazon Redshift', 'It is for analysis of stored data.'],
    ],
  },
  {
    q: 'In holiday seasons, many reads make a DynamoDB app slow. Which feature helps?',
    domain: TECH,
    right: [['DynamoDB Accelerator (DAX)', 'It is a memory cache for DynamoDB, so reads take microseconds.']],
    wrong: [
      ['Amazon ElastiCache', 'It can work, but you must change the app. DAX is made for DynamoDB.'],
      ['DynamoDB Regulator', 'This does not exist.'],
      ['Amazon CloudFront', 'It caches web content, not database reads.'],
    ],
  },
  {
    q: 'A company needs infrastructure for a new product quickly, with little setup time. Which two cloud advantages help?',
    domain: CONCEPTS,
    right: [
      ['More speed and agility', 'New resources are ready in minutes.'],
      ['Automatic scaling with demand', 'Resources grow with the new workload.'],
    ],
    wrong: [
      ['Variable cost instead of fixed cost', 'This is about money, not about speed.'],
      ['Going global in minutes', 'The product is for one country.'],
      ['Economies of scale', 'This is about lower prices.'],
    ],
  },
  {
    q: 'What is the easiest way to encrypt data of AWS services with KMS?',
    domain: SECURITY,
    right: [['Use the AWS managed keys', 'AWS creates them in your account for each service, and you do nothing more.']],
    wrong: [
      ['Create your own customer managed keys', 'You get more control but also more work.'],
      ['Encrypt in your app with the Encryption SDK', 'You must write code for it.'],
      ['Use AWS owned keys', 'They are not in your account, and you cannot see them in KMS.'],
    ],
  },
  {
    q: 'Which list has only services that AWS WAF can protect directly?',
    domain: SECURITY,
    right: [['CloudFront, Application Load Balancer, API Gateway and AppSync', 'You can attach WAF to each of them.']],
    wrong: [
      ['AppSync, CloudFront, Application Load Balancer and EC2', 'You cannot attach WAF to EC2.'],
      ['CloudFront, EC2, API Gateway and Application Load Balancer', 'You cannot attach WAF to EC2.'],
      ['Application Load Balancer, EC2 and API Gateway', 'You cannot attach WAF to EC2.'],
    ],
    note: 'To protect EC2, put an Application Load Balancer or CloudFront in front of it.',
  },
  {
    q: 'A company runs a finished product for you, and you only use it. Which cloud model is this?',
    domain: CONCEPTS,
    right: [['Software as a Service (SaaS)', 'The provider does everything, and you only use the software.']],
    wrong: [
      ['Platform as a Service (PaaS)', 'You would deploy your own app.'],
      ['Product as a Service', 'This is not a cloud model.'],
      ['Infrastructure as a Service (IaaS)', 'You would manage servers.'],
    ],
  },
  {
    q: 'Which two statements about Amazon API Gateway are correct?',
    domain: BILLING,
    right: [
      ['It can send data directly to Kinesis Data Streams', 'It can connect to many AWS services without code between them.'],
      ['It can call Lambda and be the front door of a serverless app', 'This is its most common use.'],
    ],
    wrong: [
      ['It makes REST APIs, and Storage Gateway makes WebSocket APIs', 'API Gateway makes both. Storage Gateway is for storage.'],
      ['It cannot cache results', 'REST APIs can have a cache.'],
      ['A cached answer is not counted as a call', 'You pay for it like any other call.'],
    ],
  },
  {
    q: 'A factory wants AWS hardware and services inside its own data center, for apps that need very low delay. What fits?',
    domain: CONCEPTS,
    right: [['AWS Outposts', 'AWS installs its own racks or servers in your building.']],
    wrong: [
      ['AWS Local Zones', 'They are near large cities, not in your building.'],
      ['AWS Snow Family', 'These are devices for moving data and for remote places.'],
      ['AWS Wavelength', 'It is inside mobile networks.'],
    ],
  },
  {
    q: 'Which tool gives a forecast of your AWS spending for the next 12 months?',
    domain: BILLING,
    right: [['AWS Cost Explorer', 'It uses your past cost to forecast the future.']],
    wrong: [
      ['AWS Marketplace', 'It sells software.'],
      ['Consolidated billing', 'It joins bills but makes no forecast.'],
      ['AWS Pricing Calculator', 'It estimates a plan that you enter and does not use your real spending.'],
    ],
  },
  {
    q: 'Which two statements about health checks in Elastic Beanstalk are correct?',
    domain: TECH,
    right: [
      ['Basic health reporting sends no metrics to CloudWatch', 'You need enhanced health reporting for that.'],
      ['It can check that the Auto Scaling group has at least one instance', 'This is one of the checks it makes on the environment.'],
    ],
    wrong: [
      ['Basic health never uses load balancer checks', 'It does use them when there is a load balancer.'],
      ['With a single instance, it uses the load balancer settings', 'There is no load balancer then. It uses the EC2 status checks.'],
      ['It has only basic health reporting', 'It also has enhanced health reporting.'],
    ],
  },
  {
    q: 'You run an app on AWS Lambda. What is your responsibility?',
    domain: CONCEPTS,
    right: [['The function code and its libraries', 'You write them and keep them up to date.']],
    wrong: [
      ['The physical servers', 'AWS looks after them.'],
      ['The network of the Lambda service', 'AWS looks after it.'],
      ['The operating system and runtime', 'AWS updates them.'],
    ],
  },
  {
    q: 'A finance company wants ready-made, automatic reference deployments that it can change. What helps?',
    domain: TECH,
    right: [['AWS Partner Solutions', 'They are ready deployments built by AWS and partners. The old name was Quick Starts.']],
    wrong: [
      ['AWS CloudFormation', 'It is the engine behind them, but you would write the templates yourself.'],
      ['Amazon QuickSight', 'It makes dashboards.'],
      ['AWS Elastic Beanstalk', 'It deploys your own web app.'],
    ],
  },
  {
    q: 'In which group are all services encrypted by default?',
    domain: SECURITY,
    right: [['CloudTrail logs, S3 Glacier and Storage Gateway', 'All three encrypt data without any action from you.']],
    wrong: [
      ['Storage Gateway, Application Load Balancer and CloudFront', 'For the load balancer and CloudFront, you set up HTTPS yourself.'],
      ['CloudWatch Logs, Application Load Balancer and S3 Glacier', 'For the load balancer, you set up HTTPS yourself.'],
      ['Organizations, EC2 and CloudTrail logs', 'For EC2, you choose encryption of the disks.'],
    ],
  },
  {
    q: 'What gives your AWS resources a private network that is separate from other customers?',
    domain: TECH,
    right: [['Amazon VPC', 'It is your own isolated network, where you choose the IP ranges and rules.']],
    wrong: [
      ['Amazon Route 53', 'It is DNS.'],
      ['AWS Firewall Manager', 'It manages firewall rules for many accounts.'],
      ['AWS PrivateLink', 'It connects a network to services. It is not a network.'],
    ],
  },
  {
    q: 'Which AWS service is a private Git repository?',
    domain: TECH,
    right: [['AWS CodeCommit', 'It stores your source code with version control.']],
    wrong: [
      ['AWS CodeStar', 'It was a tool for starting projects and has been closed.'],
      ['AWS CodePipeline', 'It automates the release steps.'],
      ['AWS CodeBuild', 'It builds and tests code.'],
    ],
  },
  {
    q: 'A company uses Amazon WorkSpaces. Which task does AWS do?',
    domain: SECURITY,
    right: [['Protect the physical infrastructure', 'Hardware and buildings are always the job of AWS.']],
    wrong: [
      ['Turn on CloudTrail trails', 'You set up your own logging.'],
      ['Set the network access', 'You decide who can connect.'],
      ['Manage IAM permissions', 'You manage your own users.'],
    ],
  },
  {
    q: 'Which two should a person use to sign in to the AWS console safely?',
    domain: TECH,
    right: [
      ['IAM username and password', 'This is how an IAM user signs in to the console.'],
      ['Multi-factor authentication (MFA)', 'It adds a second proof.'],
    ],
    wrong: [
      ['X.509 certificate', 'It is not used for the console.'],
      ['Access key ID', 'It is for programs, not for the console.'],
      ['Secret access key', 'It is for programs, not for the console.'],
    ],
  },
  {
    q: 'Which service gives a private, dedicated connection between AWS and your data center?',
    domain: TECH,
    right: [['AWS Direct Connect', 'It is your own line to AWS, without the internet.']],
    wrong: [
      ['AWS Site-to-Site VPN', 'It uses the public internet.'],
      ['Amazon API Gateway', 'It is for APIs.'],
      ['Amazon CloudFront', 'It delivers content to users.'],
    ],
  },
  {
    q: 'In which two do you write an IP range in CIDR notation, such as 10.0.0.0/16?',
    domain: SECURITY,
    right: [
      ['Network ACL', 'Its rules allow or deny CIDR ranges.'],
      ['Security group', 'Its rules allow CIDR ranges.'],
    ],
    wrong: [
      ['AWS Lambda', 'It runs code.'],
      ['AWS Cost Explorer', 'It shows cost.'],
      ['Amazon S3', 'It stores objects. It is not a network tool.'],
    ],
  },
  {
    q: 'Your server is being port-scanned from IP addresses of AWS. Where do you report it?',
    domain: CONCEPTS,
    right: [['To the AWS abuse team', 'It looks into bad use of AWS resources.']],
    wrong: [
      ['To AWS Support', 'Support helps with your own account.'],
      ['In AWS Trusted Advisor', 'It is a checking tool and takes no reports.'],
      ['To the CTO of Amazon', 'This is not the way to report abuse.'],
    ],
  },
  {
    q: 'Which two are included in the free AWS Basic Support?',
    domain: BILLING,
    right: [
      ['Service health information', 'Everyone can see the Health Dashboard.'],
      ['Help with account and billing questions', 'Every customer can ask about these, one to one.'],
    ],
    wrong: [
      ['Advice for your own use case', 'You need a paid plan.'],
      ['Infrastructure event management', 'You need a higher paid plan.'],
      ['Diagnostic tools on your side', 'You need a paid plan.'],
    ],
  },
  {
    q: 'A bank must keep data for 10 years at the lowest cost. Which S3 class is best?',
    domain: TECH,
    right: [['S3 Glacier Deep Archive', 'It has the lowest price of all S3 classes.']],
    wrong: [
      ['S3 Intelligent-Tiering', 'It is for changing access, not for long archives.'],
      ['S3 Glacier Flexible Retrieval', 'It costs more than Deep Archive.'],
      ['S3 Standard-IA', 'It costs much more.'],
    ],
  },
  {
    q: 'A manager wants to see how AWS resources changed in the last two weeks. Which service shows this?',
    domain: TECH,
    right: [['AWS Config', 'It has a timeline of changes for each resource.']],
    wrong: [
      ['AWS CloudTrail', 'It shows who made the calls. The state of the resource is in Config.'],
      ['Amazon Inspector', 'It looks for vulnerabilities.'],
      ['Amazon CloudWatch', 'It shows performance.'],
    ],
  },
  {
    q: 'Which events does CloudTrail log by default?',
    domain: SECURITY,
    right: [['Management events', 'These are actions on resources, such as creating an instance.']],
    wrong: [
      ['Data events and Insights events', 'You must turn both on, and they cost extra.'],
      ['Insights events only', 'You must turn them on.'],
      ['Data events only', 'You must turn them on. An example is reading an S3 object.'],
    ],
  },
  {
    q: 'One app sends each order directly to another app. How can you separate them without losing messages?',
    domain: TECH,
    right: [['Amazon SQS', 'The queue keeps each message until the second app has processed it.']],
    wrong: [
      ['Amazon Kinesis Data Streams', 'It is for big data streams and is more than you need.'],
      ['AWS Lambda', 'It runs code but does not store messages.'],
      ['Amazon SNS', 'It does not keep messages. If the other app is down for long, they can be lost.'],
    ],
  },
  {
    q: 'With which service does the customer have the most to manage?',
    domain: CONCEPTS,
    right: [['Amazon EC2', 'You manage the guest OS, patches, apps and firewall rules.']],
    wrong: [
      ['Amazon DynamoDB', 'AWS runs everything except your data and permissions.'],
      ['Amazon S3', 'AWS runs everything except your data and permissions.'],
      ['AWS Elastic Beanstalk', 'It sets up and updates the platform for you.'],
    ],
  },
  {
    q: 'What helps you group many AWS resources and run tasks on all of them together?',
    domain: TECH,
    right: [['AWS Resource Groups', 'You group resources, for example by tag, and then act on the whole group.']],
    wrong: [
      ['Tags', 'They are labels only. A Resource Group uses them.'],
      ['Amazon WorkSpaces', 'It gives virtual desktops.'],
      ['AWS Organizations', 'It groups accounts, not resources.'],
    ],
  },
  {
    q: 'A shop wants weekly sales reports in interactive dashboards that open on any device. Which service fits?',
    domain: TECH,
    right: [['Amazon QuickSight', 'It is the AWS service for charts and dashboards.']],
    wrong: [
      ['AWS Glue', 'It prepares data.'],
      ['Amazon Athena', 'It runs SQL queries but makes no dashboards.'],
      ['Amazon SageMaker', 'It is for machine learning.'],
    ],
    note: 'Since October 2025 it is a part of a larger product, Quick, and its name is written "Quick Sight".',
  },
  {
    q: 'A company wants cheap and easy hosting for WordPress blogs, without setting up servers and databases. What fits?',
    domain: TECH,
    right: [['Amazon Lightsail', 'It has a ready WordPress setup at a fixed monthly price.']],
    wrong: [
      ['Amazon S3', 'It hosts only static sites. WordPress needs PHP and a database.'],
      ['AWS Fargate', 'You must build containers and a database.'],
      ['Amazon EC2 with S3', 'You must install and manage everything.'],
    ],
  },
  {
    q: 'In the past, IT teams bought too many servers for peak times. Which cloud feature lets you use only the right amount?',
    domain: CONCEPTS,
    right: [['Elasticity', 'Resources grow and shrink with real demand.']],
    wrong: [
      ['Resiliency', 'This is about recovering from failure.'],
      ['Horizontal scaling', 'This is one way to grow. Elasticity is growing and shrinking to fit.'],
      ['Reliability', 'This is about working correctly.'],
    ],
  },
  {
    q: 'Where can you find examples of good AWS solution designs?',
    domain: CONCEPTS,
    right: [['AWS Architecture Center', 'It has reference diagrams, patterns and best practices.']],
    wrong: [
      ['AWS Trusted Advisor', 'It checks your own account.'],
      ['AWS Marketplace', 'It sells software.'],
      ['An AWS consulting partner', 'It can design for you, but it is not a library of examples.'],
    ],
  },
  {
    q: 'Each department and project must be charged for the AWS resources it uses. Which feature helps?',
    domain: TECH,
    right: [['Cost allocation tags', 'You label resources by department or project, and the cost is split by label.']],
    wrong: [
      ['AWS Marketplace', 'It sells software.'],
      ['AWS Cost and Usage Report', 'It lists the cost but needs the tags to split it by project.'],
      ['AWS Budgets', 'It sends alerts.'],
    ],
  },
  {
    q: 'A company wants to build and update its server images automatically, for EC2 and for on-premises. Which service fits?',
    domain: TECH,
    right: [['EC2 Image Builder', 'It builds, tests and shares fresh images on a schedule.']],
    wrong: [
      ['An AMI', 'It is the image itself. Something must still keep it up to date.'],
      ['CloudFormation templates', 'They create infrastructure, not images.'],
      ['AWS Systems Manager', 'It patches running servers. Image Builder is made for images.'],
    ],
  },
  {
    q: 'A hospital wants to copy its servers to AWS all the time, so it can recover fast after a disaster. Which service fits?',
    domain: BILLING,
    right: [['AWS Elastic Disaster Recovery', 'It copies physical, virtual and cloud servers all the time and starts them in AWS when needed.']],
    wrong: [
      ['CloudCover Disaster Recovery', 'This service does not exist.'],
      ['AWS Storage Gateway', 'It links storage but does not recover servers.'],
      ['AWS Snowball Edge', 'It is a device for moving data.'],
    ],
    note: 'Older tests give the answer "CloudEndure Disaster Recovery". AWS closed it and replaced it with Elastic Disaster Recovery.',
  },
  {
    q: 'Which pair are both Savings Plans from AWS?',
    domain: BILLING,
    right: [['Compute and EC2 Instance', 'Compute is more flexible (EC2, Fargate, Lambda). EC2 Instance has a bigger discount for one family in one Region.']],
    wrong: [
      ['Reserved Instance and EC2 Instance', 'A Reserved Instance is a different offer.'],
      ['Instance and Storage', 'There is no Storage Savings Plan.'],
      ['Compute and Storage', 'There is no Storage Savings Plan.'],
    ],
    note: 'Older tests say there are only two types. Today there are also SageMaker AI and Database Savings Plans.',
  },
  {
    q: 'Which tool manages Snowball devices through a graphical screen, without commands?',
    domain: TECH,
    right: [['AWS OpsHub', 'It is a desktop app for setting up and using Snow devices.']],
    wrong: [
      ['Amazon AppStream 2.0', 'It streams desktop apps to a browser.'],
      ['AWS Transfer Family', 'It moves files with SFTP and similar protocols.'],
      ['AWS Config', 'It records configuration.'],
    ],
  },
  {
    q: 'Which two statements about Control Tower and service control policies (SCPs) are correct?',
    domain: SECURITY,
    right: [
      ['SCPs manage permissions in an organization', 'They set the most that member accounts can do.'],
      ['Control Tower sets up new accounts with ready blueprints and guardrails', 'This safe starting setup is called a landing zone.'],
    ],
    wrong: [
      ['SCPs also limit the management account', 'They affect only member accounts.'],
      ['SCPs give permissions to accounts', 'They only set limits. IAM policies give the permissions.'],
      ['Control Tower sends daily reminders', 'It uses guardrails that run all the time, not reminders.'],
    ],
  },
  {
    q: 'Which free tool asks you questions about your workload and compares it with AWS best practices?',
    domain: CONCEPTS,
    right: [['AWS Well-Architected Tool', 'You answer the questions, and it lists the risks and improvements.']],
    wrong: [
      ['AWS Trusted Advisor', 'It checks the account automatically and asks no questions.'],
      ['AWS Well-Architected Framework', 'It is the set of best practices. The tool uses it.'],
      ['AWS Technical Account Manager', 'This is a person, and is not free.'],
    ],
  },
  {
    q: 'When is predictive scaling the best choice for an Auto Scaling group?',
    domain: TECH,
    right: [['Traffic follows a regular daily or weekly pattern', 'It learns the pattern and adds capacity before the traffic comes.']],
    wrong: [
      ['You want to scale by the number of messages in SQS', 'Use dynamic scaling with a CloudWatch metric.'],
      ['You want to keep CPU near 40%', 'Use target tracking.'],
      ['You always need the same number of instances', 'Set a fixed size. No scaling policy is needed.'],
    ],
  },
  {
    q: 'An app keeps large caches in memory. Which type of EC2 instance fits?',
    domain: TECH,
    right: [['Memory optimized', 'It has a lot of RAM for each CPU.']],
    wrong: [
      ['Compute optimized', 'It is for heavy CPU work.'],
      ['Storage optimized', 'It is for very fast local disks.'],
      ['Accelerated computing', 'It has GPUs, for example for machine learning.'],
    ],
  },
  {
    q: 'A university can lose a few hours of data after a disaster and wants the cheapest recovery plan. Which one is it?',
    domain: CONCEPTS,
    right: [['Backup and restore', 'You keep only backups and build the systems again when needed.']],
    wrong: [
      ['Multi-site active-active', 'It is the most expensive and has almost no data loss.'],
      ['Warm standby', 'A small copy always runs, so it costs more.'],
      ['Pilot light', 'The data is always live in the second place, so it costs more.'],
    ],
  },
  {
    q: 'Which two of these are free in themselves?',
    domain: BILLING,
    right: [
      ['AWS Auto Scaling', 'You pay only for the instances it starts.'],
      ['AWS Elastic Beanstalk', 'You pay only for the resources it creates.'],
    ],
    wrong: [
      ['Detailed CloudWatch monitoring of EC2', 'Basic monitoring is free, but detailed monitoring costs extra.'],
      ['EC2 Spot Instances', 'They are cheap but not free.'],
      ['An Elastic IP address', 'AWS charges for public IPv4 addresses, whether they are used or not.'],
    ],
  },
  {
    q: 'Which two are security best practices for IAM?',
    domain: SECURITY,
    right: [
      ['Use roles between accounts instead of sharing credentials', 'A role gives temporary access, and nobody shares a password.'],
      ['Give only the permissions needed for the task', 'This is called least privilege.'],
    ],
    wrong: [
      ['Use MFA so several people can be root', 'MFA protects the root user. It is not for sharing it.'],
      ['Never change passwords and keys', 'Change them regularly.'],
      ['Share the root user for billing work', 'Never share it. Give billing permissions to a normal user.'],
    ],
  },
  {
    q: 'Which two are NoSQL databases on AWS?',
    domain: TECH,
    right: [
      ['Amazon DocumentDB', 'It stores JSON documents.'],
      ['Amazon Neptune', 'It stores graphs.'],
    ],
    wrong: [
      ['Amazon RDS', 'It is relational.'],
      ['Amazon Aurora', 'It is relational.'],
      ['AWS Storage Gateway', 'It is not a database.'],
    ],
  },
  {
    q: 'Older support plans: which two statements are correct?',
    domain: BILLING,
    right: [
      ['Only Enterprise has a designated Technical Account Manager', 'Enterprise On-Ramp had only a pool of them.'],
      ['Basic and Developer had only the core Trusted Advisor checks', 'The full set started with the Business plan.'],
    ],
    wrong: [
      ['Business included the Concierge team', 'It came only with the Enterprise plans.'],
      ['Only Enterprise gave advice for your use case', 'Business gave it too.'],
      ['Event management was free with Business', 'With Business you paid extra for it, and Developer could not have it.'],
    ],
    note: 'The Developer, Business and Enterprise On-Ramp plans ended on 1 January 2027.',
  },
  {
    q: 'Which service watches all the time for malicious and unauthorized behavior in your accounts and workloads?',
    domain: SECURITY,
    right: [['Amazon GuardDuty', 'It reads logs all the time and reports threats.']],
    wrong: [
      ['Amazon Inspector', 'It looks for weaknesses, not for attacks.'],
      ['AWS Security Hub', 'It collects findings from other services, such as GuardDuty.'],
      ['Amazon Detective', 'It helps you to study a finding afterwards.'],
    ],
  },
  {
    q: 'Someone changed a security group. Where can you see who did it?',
    domain: TECH,
    right: [['AWS CloudTrail', 'It records the user, time and IP address of each API call.']],
    wrong: [
      ['AWS X-Ray', 'It traces requests in an app.'],
      ['Amazon Inspector', 'It looks for vulnerabilities.'],
      ['AWS Trusted Advisor', 'It may warn about open ports but does not show who opened them.'],
    ],
  },
  {
    q: 'A media company cannot predict when its S3 data will be read. Which class saves the most?',
    domain: TECH,
    right: [['S3 Intelligent-Tiering', 'It moves each object to the cheapest tier by how often it is used.']],
    wrong: [
      ['S3 Standard-IA', 'If the data is suddenly read a lot, the retrieval fees grow.'],
      ['S3 Standard', 'You pay the full price even when nobody reads the data.'],
      ['S3 Random Access', 'This class does not exist.'],
    ],
  },
  {
    q: 'On-premises apps share files over NFS. They will move to EC2. Which storage needs the fewest changes?',
    domain: TECH,
    right: [['Amazon EFS', 'It uses NFS too, and many instances can use it at the same time.']],
    wrong: [
      ['Amazon S3', 'It is object storage, so the apps would need changes.'],
      ['AWS Storage Gateway', 'It is for apps that stay on-premises.'],
      ['Amazon EBS', 'It is a disk for one instance, not a shared NFS system.'],
    ],
  },
  {
    q: 'Which data does Amazon Detective use to study security problems?',
    domain: SECURITY,
    right: [['CloudTrail logs, VPC Flow Logs and GuardDuty findings', 'It joins them to show what happened and when.']],
    wrong: [
      ['CloudWatch Logs, CloudTrail logs and S3 access logs', 'It does not use CloudWatch Logs or S3 access logs as its sources.'],
      ['CloudWatch Logs, VPC Flow Logs and GuardDuty findings', 'CloudWatch Logs is not one of its sources. CloudTrail is missing.'],
      ['CloudWatch Logs, CloudTrail logs and Inspector logs', 'CloudWatch Logs and Inspector logs are not its main sources.'],
    ],
  },
  {
    q: 'Which two statements about sharing responsibility with AWS are true?',
    domain: SECURITY,
    right: [
      ['AWS patches the infrastructure; you patch your guest OS and apps', 'Patch management is a shared control.'],
      ['AWS trains its employees; you train yours', 'Training is a shared control.'],
    ],
    wrong: [
      ['For S3, AWS also sets the access permissions for you', 'You set the permissions and encryption options.'],
      ['For EC2, AWS does all the security work', 'EC2 is IaaS, so you do much of it.'],
      ['AWS configures your guest OS, databases and apps', 'You do this.'],
    ],
  },
  {
    q: 'What controls the traffic that comes in to one EC2 instance?',
    domain: SECURITY,
    right: [['Security group', 'It is the firewall of the instance.']],
    wrong: [
      ['AWS Resource Groups', 'They group resources for management.'],
      ['Network ACL', 'It controls the whole subnet, not one instance.'],
      ['Route table', 'It says where traffic goes, not whether it is allowed.'],
    ],
  },
  {
    q: 'Employees must use desktop apps in a browser, and the company wants no servers to manage. Which service fits?',
    domain: CONCEPTS,
    right: [['Amazon AppStream 2.0', 'It streams single desktop apps to a browser.']],
    wrong: [
      ['AWS Snowball', 'It is a device for moving data.'],
      ['AWS Outposts', 'It is AWS hardware in your building.'],
      ['Amazon WorkSpaces', 'It gives a full desktop, not only single apps.'],
    ],
    note: 'Since November 2025 its name is Amazon WorkSpaces Applications.',
  },
  {
    q: 'A CRM app uses MySQL. Which AWS database is the right one?',
    domain: TECH,
    right: [['Amazon Aurora', 'It is relational and works with MySQL, so the app changes very little.']],
    wrong: [
      ['Amazon ElastiCache', 'It is a cache.'],
      ['Amazon Neptune', 'It is a graph database.'],
      ['Amazon DynamoDB', 'It is NoSQL, so the app would need a redesign.'],
    ],
  },
]
