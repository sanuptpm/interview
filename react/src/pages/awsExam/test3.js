import { BILLING, CONCEPTS, SECURITY, TECH } from './domains.js'

export default [
  {
    q: 'You have a main site and a backup site that is used only if the main one fails. Which Route 53 policy fits?',
    domain: TECH,
    right: [['Failover routing', 'Route 53 checks the health of the main site and switches to the backup when it fails.']],
    wrong: [
      ['Latency-based routing', 'It uses both sites all the time and picks the faster one.'],
      ['Weighted routing', 'It shares traffic between sites by weight.'],
      ['Simple routing', 'It has no backup.'],
    ],
    note: 'This setup is called active-passive.',
  },
  {
    q: 'What is true about the price of AWS Shield Advanced?',
    domain: BILLING,
    right: [['It can protect you from higher bills caused by a DDoS attack', 'You can ask for credits if an attack made your protected resources scale up.']],
    wrong: [
      ['It is free with the Business plan', 'Shield Advanced is always a paid subscription.'],
      ['It is free with the Enterprise plan', 'Shield Advanced is always a paid subscription.'],
      ['It is free with every support plan', 'Only Shield Standard is free for everyone.'],
    ],
  },
  {
    q: 'Which two statements about security groups and network ACLs are correct?',
    domain: TECH,
    right: [
      ['A security group is stateful: the reply is allowed automatically', 'If a request is allowed in, its answer can go out without another rule.'],
      ['A network ACL has numbered rules, checked from the lowest number', 'The first rule that matches decides.'],
    ],
    wrong: [
      ['A security group is stateless', 'It is stateful.'],
      ['A network ACL is stateful', 'It is stateless, so you must allow the reply too.'],
      ['A security group checks numbered rules in order', 'It looks at all its rules together. There are no numbers.'],
    ],
  },
  {
    q: 'Where can developers find common customer questions with answers from AWS?',
    domain: CONCEPTS,
    right: [['AWS Knowledge Center', 'It has articles and videos for the most common questions.']],
    wrong: [
      ['AWS Health Dashboard', 'It shows the status of services.'],
      ['AWS Marketplace', 'It sells software.'],
      ['AWS Support Center', 'This is where you open your own support cases.'],
    ],
    note: 'The Knowledge Center is now a part of AWS re:Post.',
  },
  {
    q: 'Old records must be kept for 10 years and are almost never read. Which storage is the cheapest durable choice?',
    domain: TECH,
    right: [['S3 Glacier Deep Archive', 'It has the lowest storage price and is made for keeping data for many years.']],
    wrong: [
      ['S3 Glacier Flexible Retrieval', 'It is also an archive, but it costs more.'],
      ['Amazon EFS', 'It is a file system for active data and costs much more.'],
      ['AWS Storage Gateway', 'It is a link to AWS storage, not an archive.'],
    ],
  },
  {
    q: 'Which two services are regional?',
    domain: TECH,
    right: [
      ['Amazon Rekognition', 'You call it in a Region that you choose.'],
      ['AWS Lambda', 'Each function lives in one Region.'],
    ],
    wrong: [
      ['IAM', 'It is global.'],
      ['Amazon CloudFront', 'It is global and uses edge locations.'],
      ['Amazon Route 53', 'It is a global DNS service.'],
    ],
  },
  {
    q: 'Which two tasks must the customer do under the shared responsibility model?',
    domain: SECURITY,
    right: [
      ['Manage IAM users and roles', 'You decide who can do what.'],
      ['Update the operating system of an EC2 instance', 'On EC2 the guest OS is yours.'],
    ],
    wrong: [
      ['Check the compliance of the AWS infrastructure', 'AWS and its auditors do this.'],
      ['Secure the AWS global network', 'AWS does this.'],
      ['Stop AWS employees from reading customer data', 'AWS controls its own employees.'],
    ],
  },
  {
    q: 'What holds the information needed to launch an EC2 instance, such as the OS and software?',
    domain: TECH,
    right: [['Amazon Machine Image (AMI)', 'It is a template with the OS, software and disk settings.']],
    wrong: [
      ['Amazon EBS', 'It is the disk of an instance.'],
      ['AWS Lambda', 'It runs code without servers.'],
      ['Amazon EFS', 'It is a shared file system.'],
    ],
  },
  {
    q: 'Which two are good practices in IAM?',
    domain: SECURITY,
    right: [
      ['Turn on MFA for all users', 'A stolen password alone is then not enough.'],
      ['Change credentials regularly', 'An old key that was leaked stops working.'],
    ],
    wrong: [
      ['Create a few users and share them', 'Each person needs their own identity, or you cannot see who did what.'],
      ['Give full permissions so you do not need to add more later', 'Give only what is needed.'],
      ['Share the root access keys with other admins', 'Never share them. It is best not to have root keys at all.'],
    ],
  },
  {
    q: 'Which of these S3 classes is made for archiving data?',
    domain: TECH,
    right: [['S3 Glacier Flexible Retrieval', 'It is a low-cost archive. You wait minutes to hours for the data.']],
    wrong: [
      ['S3 Intelligent-Tiering', 'It is for data with unknown access.'],
      ['S3 One Zone-IA', 'It is for rare but fast access, in one zone.'],
      ['S3 Standard', 'It is for data that is used often.'],
    ],
  },
  {
    q: 'By law, a shop must block its website in certain countries. Which service is best?',
    domain: CONCEPTS,
    right: [['AWS WAF', 'A geographic rule blocks requests from the countries you choose.']],
    wrong: [
      ['AWS Shield', 'It stops DDoS attacks and does not filter by country.'],
      ['Amazon Inspector', 'It looks for vulnerabilities.'],
      ['AWS Artifact', 'It has compliance documents but cannot block visitors.'],
    ],
  },
  {
    q: 'Which elements must be in every statement of an IAM policy?',
    domain: TECH,
    right: [['Effect and Action', 'Effect says allow or deny. Action says what. (NotAction can replace Action.)']],
    wrong: [
      ['Effect and Sid', 'Sid is only an optional name.'],
      ['Action and Condition', 'Condition is optional.'],
      ['Sid and Principal', 'Sid is optional, and Principal is used only in resource policies.'],
    ],
    note: 'An identity policy also needs Resource, which says on what.',
  },
  {
    q: 'A company wants to attack its own AWS systems to test them, without asking AWS first. What is this called?',
    domain: SECURITY,
    right: [['Penetration testing', 'AWS allows it for a list of services without approval, if you follow the rules.']],
    wrong: [
      ['AWS Secrets Manager', 'It stores secrets.'],
      ['Network stress testing', 'This sends huge traffic and has its own policy.'],
      ['Amazon Inspector', 'It is an automatic scanner, not a test by your security team.'],
    ],
  },
  {
    q: 'Which three types of budget can you create in AWS Budgets?',
    domain: BILLING,
    right: [
      ['Cost budget', 'It follows how much money you spend.'],
      ['Usage budget', 'It follows how much you use, such as hours or GB.'],
      ['Reservation budget', 'It follows the use or coverage of your reservations.'],
    ],
    wrong: [
      ['Software budget', 'This type does not exist.'],
      ['Hardware budget', 'This type does not exist.'],
    ],
    note: 'There is also a Savings Plans budget.',
  },
  {
    q: 'A startup wants to run Docker containers but also reach the servers under them. Which service fits?',
    domain: TECH,
    right: [['Amazon ECS', 'With EC2 capacity you manage the servers and can log in to them.']],
    wrong: [
      ['AWS Lambda', 'You cannot reach its servers.'],
      ['Amazon ECR', 'It only stores images.'],
      ['AWS Fargate', 'It hides the servers from you.'],
    ],
  },
  {
    q: 'A static website is in S3, but visitors cannot open it. What should you fix?',
    domain: TECH,
    right: [['The bucket policy', 'The policy must let the public read the objects. Block Public Access must also allow this.']],
    wrong: [
      ['Turn off encryption', 'Encryption does not stop public reading of a normal website.'],
      ['Turn on replication', 'It copies objects but does not give access.'],
      ['Turn on versioning', 'It keeps old versions but does not give access.'],
    ],
  },
  {
    q: 'Which service is made for online analytical processing (OLAP)?',
    domain: TECH,
    right: [['Amazon Redshift', 'It is a data warehouse for complex queries on large data.']],
    wrong: [
      ['Amazon ElastiCache', 'It is a cache in memory.'],
      ['Amazon DynamoDB', 'It is for fast, small reads and writes.'],
      ['Amazon RDS', 'It is for daily transactions (OLTP).'],
    ],
  },
  {
    q: 'Which Well-Architected pillar tells you to keep infrastructure as code?',
    domain: CONCEPTS,
    right: [['Operational Excellence', 'One of its principles is to perform operations as code.']],
    wrong: [
      ['Security', 'It is about protecting data and systems.'],
      ['Cost Optimization', 'It is about spending less.'],
      ['Performance Efficiency', 'It is about using the right resources well.'],
    ],
  },
  {
    q: 'A static website is in an S3 bucket in Asia. How can it be made faster for users around the world?',
    domain: TECH,
    right: [['Put Amazon CloudFront in front of it', 'CloudFront caches the pages near users everywhere.']],
    wrong: [
      ['Use AWS WAF', 'It is for security, not speed.'],
      ['Use S3 Transfer Acceleration', 'It is for faster uploads over long distances, not for caching a website.'],
      ['Use AWS CloudFormation', 'It creates resources.'],
    ],
  },
  {
    q: 'A company wants separate invoices for development and production. What should it do?',
    domain: BILLING,
    right: [['Use a separate AWS account for each', 'Invoices are made for each account, so two accounts give two invoices.']],
    wrong: [
      ['Tag the resources', 'Tags split the cost in reports but do not make separate invoices.'],
      ['Use AWS Cost Explorer', 'It shows cost but does not make invoices.'],
      ['Use AWS Organizations', 'It does the opposite: it joins the bills.'],
    ],
  },
  {
    q: 'How do you best protect S3 objects from being deleted by mistake?',
    domain: TECH,
    right: [['Turn on versioning', 'Old versions stay, so you can bring a deleted object back.']],
    wrong: [
      ['Use Transfer Acceleration', 'It makes uploads faster.'],
      ['Use a lifecycle rule', 'It moves or deletes objects and does not protect them.'],
      ['Choose another storage class', 'A class changes price and speed, not protection from deletion.'],
    ],
  },
  {
    q: 'Which two statements about the shared responsibility model are correct?',
    domain: SECURITY,
    right: [
      ['AWS is responsible for security OF the cloud', 'AWS protects the buildings, hardware and network.'],
      ['For services like S3, AWS runs the infrastructure, OS and platform', 'You only look after your data and its permissions.'],
    ],
    wrong: [
      ['For EC2, AWS looks after the guest OS', 'For EC2 this is your job.'],
      ['AWS trains the employees of its customers', 'Each side trains its own employees.'],
      ['Configuration management is only for the customer', 'It is shared.'],
    ],
  },
  {
    q: 'Which security service does AWS run for you without any setup?',
    domain: SECURITY,
    right: [['AWS Shield Standard', 'It is always on for every customer.']],
    wrong: [
      ['AWS WAF', 'You create the rules yourself.'],
      ['Security group', 'You write the rules yourself.'],
      ['AWS Shield Advanced', 'You must subscribe and choose what to protect.'],
    ],
  },
  {
    q: 'What are the two main parts of the AWS Lambda price?',
    domain: TECH,
    right: [
      ['The number of requests', 'You pay for each call of the function.'],
      ['How long the function runs', 'You pay for the running time, based on the memory you set.'],
    ],
    wrong: [
      ['The size of the code package', 'It has a limit, but it does not set the run price.'],
      ['The programming language', 'All languages have the same price.'],
      ['The number of code lines', 'AWS does not count lines.'],
    ],
  },
  {
    q: 'How do you improve the availability of a group of EC2 instances?',
    domain: TECH,
    right: [['Put them in different Availability Zones of one Region', 'If one zone fails, the others continue.']],
    wrong: [
      ['Put them in the same zone across two Regions', 'A zone belongs to only one Region, so this is not possible.'],
      ['Put them in different Regions of the same zone', 'A zone is inside a Region, not the other way.'],
      ['Put them all in one zone', 'If that zone fails, everything stops.'],
    ],
  },
  {
    q: 'Which service releases code to both EC2 instances and on-premises servers?',
    domain: TECH,
    right: [['AWS CodeDeploy', 'It works with EC2, Lambda, ECS and on-premises servers.']],
    wrong: [
      ['AWS CodePipeline', 'It joins the release steps and calls a tool like CodeDeploy.'],
      ['AWS CodeCommit', 'It stores code.'],
      ['AWS CloudFormation', 'It creates infrastructure, not app releases.'],
    ],
  },
  {
    q: 'AWS hardware failed and damaged one of your EBS volumes. What tells you about it and what to do?',
    domain: SECURITY,
    right: [['AWS Health Dashboard: your account health', 'It lists the resources affected in your account and gives steps to fix it.']],
    wrong: [
      ['AWS Config', 'It records settings, not hardware failures.'],
      ['AWS Trusted Advisor', 'It gives best practice advice.'],
      ['Amazon GuardDuty', 'It looks for threats.'],
    ],
  },
  {
    q: 'Which two services always encrypt data at rest without any action from you?',
    domain: SECURITY,
    right: [
      ['AWS Storage Gateway', 'It encrypts the data that it stores in AWS by default.'],
      ['Amazon S3', 'Since January 2023, all new objects are encrypted by default.'],
    ],
    wrong: [
      ['Amazon EBS', 'You choose it, or turn on encryption by default for the Region.'],
      ['Amazon EFS', 'You choose it when you create the file system.'],
      ['Amazon RDS', 'You choose it when you create the database.'],
    ],
  },
  {
    q: 'Which two statements about cost allocation tags are true?',
    domain: BILLING,
    right: [
      ['You must activate AWS tags and your own tags before they show in cost reports', 'Each kind is activated separately in the Billing console.'],
      ['On one resource, a tag key is unique and has one value', 'For example, one resource cannot have two "Project" tags.'],
    ],
    wrong: [
      ['Every resource must have tags before a report works', 'Tags are optional.'],
      ['One tag key can have many values on the same resource', 'Only one value is allowed.'],
      ['Only your own tags must be activated', 'AWS tags must be activated too.'],
    ],
  },
  {
    q: 'Code must run each time a new file is uploaded to S3. Which service is best?',
    domain: TECH,
    right: [['AWS Lambda', 'S3 can start a Lambda function for every upload.']],
    wrong: [
      ['Amazon EC2', 'A server would have to run and check all the time.'],
      ['Amazon ECS', 'It is for running containers and is not started directly by S3.'],
      ['Amazon SQS', 'It can hold the event but cannot run code.'],
    ],
  },
  {
    q: 'Which service watches your AWS account for threats and malicious activity?',
    domain: SECURITY,
    right: [['Amazon GuardDuty', 'It studies logs with machine learning and reports strange activity.']],
    wrong: [
      ['AWS CloudTrail', 'It records activity but does not judge it. GuardDuty reads its data.'],
      ['AWS Trusted Advisor', 'It gives best practice advice.'],
      ['Amazon CloudWatch', 'It is for performance monitoring.'],
    ],
  },
  {
    q: 'A company wants its cloud spending to match its business goals. Which AWS CAF perspective has strategy management?',
    domain: CONCEPTS,
    right: [['Business', 'It makes sure that cloud investment brings business results.']],
    wrong: [
      ['Operations', 'It is about running services every day.'],
      ['Governance', 'It is about control, risk and budgets.'],
      ['Platform', 'It is about building the technical platform.'],
    ],
  },
  {
    q: 'Which S3 storage class has the lowest availability?',
    domain: TECH,
    right: [['S3 One Zone-IA', 'It is designed for 99.5% because the data is in only one zone.']],
    wrong: [
      ['S3 Intelligent-Tiering', 'It is designed for 99.9%.'],
      ['S3 Glacier Flexible Retrieval', 'It is designed for 99.99% after the data is restored.'],
      ['S3 Standard', 'It is designed for 99.99%.'],
    ],
  },
  {
    q: 'What can Amazon Rekognition do without any training?',
    domain: TECH,
    right: [['Find objects in a photo', 'It returns labels such as "car" or "tree".']],
    wrong: [
      ['Turn a photo to black and white', 'It does not edit images.'],
      ['Resize photos', 'It does not edit images.'],
      ['Find the pose of a human body', 'This is not a ready feature. You would build a model for it.'],
    ],
  },
  {
    q: 'Which two statements about EFS and EBS prices are correct?',
    domain: BILLING,
    right: [
      ['EBS snapshots store only the changed blocks', 'After the first snapshot, you pay only for what changed.'],
      ['EFS Infrequent Access charges a fee for each read and write', 'Storage is cheap, but access costs extra.'],
    ],
    wrong: [
      ['A snapshot costs the same as the full volume size', 'You pay for the data stored in the snapshot, not the volume size.'],
      ['EC2 data transfer is always charged for the EBS snapshot APIs', 'These APIs have their own price. In the same Region there is no EC2 transfer charge.'],
      ['With AWS Backup, restoring EFS data is free', 'You pay for restored data too.'],
    ],
  },
  {
    q: 'Which two give block-level storage?',
    domain: TECH,
    right: [
      ['Instance store', 'It is a block disk on the host server.'],
      ['Amazon EBS', 'It is a block disk over the network.'],
    ],
    wrong: [
      ['Amazon EFS', 'It is file storage.'],
      ['Amazon ECS', 'It runs containers.'],
      ['Amazon S3', 'It is object storage.'],
    ],
  },
  {
    q: 'You launch an EC2 instance in a Region. Which AMI can you use?',
    domain: TECH,
    right: [['Only an AMI from the same Region', 'To use it somewhere else, copy the AMI to that Region first. It does not change the speed.']],
    wrong: [
      ['Any AMI, because AMIs are global', 'An AMI belongs to one Region.'],
      ['One from the same Region, because it is faster', 'The Region is a rule. It is not about speed.'],
      ['One from another Region, but it is slower', 'You cannot launch from another Region.'],
    ],
  },
  {
    q: 'Which two services are made for moving data to AWS?',
    domain: SECURITY,
    right: [
      ['AWS Snowball', 'It is a physical device that carries large data to AWS.'],
      ['AWS Database Migration Service', 'It moves databases while they keep running.'],
    ],
    wrong: [
      ['AWS Transit Gateway', 'It connects networks.'],
      ['AWS Direct Connect', 'It is a network line, not a migration tool.'],
      ['AWS Site-to-Site VPN', 'It is an encrypted tunnel, not a migration tool.'],
    ],
    note: 'Since 7 November 2025, Snowball Edge is open only to existing customers. New customers use DataSync or Data Transfer Terminal. Practice questions may still use Snowball.',
  },
  {
    q: 'Which AWS Lambda task is done by the customer?',
    domain: SECURITY,
    right: [['Managing the versions of the function', 'The code and its versions are yours.']],
    wrong: [
      ['Setting up the network of the Lambda service', 'AWS does this.'],
      ['Looking after the runtime environments', 'AWS updates the runtimes that it provides.'],
      ['Patching the operating system', 'AWS does this.'],
    ],
  },
  {
    q: 'Which cloud model is Gmail?',
    domain: CONCEPTS,
    right: [['Software as a Service (SaaS)', 'You only use the finished product in the browser.']],
    wrong: [
      ['Infrastructure as a Service (IaaS)', 'This gives you servers, as EC2 does.'],
      ['Platform as a Service (PaaS)', 'This gives you a place to run your own app.'],
      ['Function as a Service (FaaS)', 'This runs your functions, as Lambda does.'],
    ],
  },
  {
    q: 'Which two services can show EC2 instances that are hardly used, without any setup?',
    domain: CONCEPTS,
    right: [
      ['AWS Cost Explorer', 'Its rightsizing advice points to idle and too large instances.'],
      ['AWS Trusted Advisor', 'It has a check for EC2 instances with low use.'],
    ],
    wrong: [
      ['Amazon CloudWatch', 'It has the numbers, but you must set up the alarms and read them.'],
      ['AWS Budgets', 'It gives cost alerts only.'],
      ['Cost and Usage Report', 'It is raw data that you must study yourself.'],
    ],
  },
  {
    q: 'Which two are categories of AWS Trusted Advisor checks?',
    domain: SECURITY,
    right: [
      ['Cost optimization', 'It finds idle and wasted resources.'],
      ['Service limits', 'It warns you when you get near a quota.'],
    ],
    wrong: [
      ['Documentation', 'This is not a category.'],
      ['Elasticity', 'This is not a category.'],
      ['Change management', 'This is not a category.'],
    ],
    note: 'The others are performance, security, fault tolerance and operational excellence.',
  },
  {
    q: 'Which two are parts of a Site-to-Site VPN?',
    domain: TECH,
    right: [
      ['Virtual private gateway', 'It is the end of the VPN on the AWS side.'],
      ['Customer gateway', 'It represents your device on the company side.'],
    ],
    wrong: [
      ['NAT gateway', 'It lets private servers reach the internet.'],
      ['Internet gateway', 'It connects a VPC to the internet.'],
      ['Storage Gateway', 'It is for storage, not for networks.'],
    ],
  },
  {
    q: 'A research app is flexible and can be interrupted. Which EC2 option is the cheapest?',
    domain: BILLING,
    right: [['Spot Instance', 'It uses spare capacity at up to 90% off. Interruption is fine here.']],
    wrong: [
      ['On-Demand Instance', 'It is full price.'],
      ['Dedicated Host', 'It is the most expensive.'],
      ['Reserved Instance', 'It needs a commitment, and the discount is smaller.'],
    ],
  },
  {
    q: 'Which two statements about an EC2 Auto Scaling group are correct?',
    domain: TECH,
    right: [
      ['It scales in: it removes instances when demand falls', '"In" means fewer instances.'],
      ['It scales out: it adds instances when demand rises', '"Out" means more instances.'],
    ],
    wrong: [
      ['It scales up to a more powerful instance', 'It changes the number of instances, not their size.'],
      ['It scales down to a less powerful instance', 'It changes the number of instances, not their size.'],
      ['It "scales down" by removing instances', 'Removing instances is called scaling in, not down.'],
    ],
  },
  {
    q: 'What is the main benefit of an RDS read replica?',
    domain: TECH,
    right: [['Better scalability', 'Reads are shared between the main database and the replicas.']],
    wrong: [
      ['Better availability', 'This is the goal of Multi-AZ.'],
      ['Protection when a Region fails', 'A replica in another Region can help, but it is not the main goal.'],
      ['Lower cost', 'You pay for each replica.'],
    ],
  },
  {
    q: 'A bank must keep copies of its S3 data in places far from each other. What needs the least effort?',
    domain: TECH,
    right: [['S3 Cross-Region Replication', 'S3 copies new objects to a bucket in another Region automatically.']],
    wrong: [
      ['A Lambda function that copies each object', 'It works, but you must write and run the code.'],
      ['S3 Same-Region Replication', 'The copy stays in the same Region, so it is not far away.'],
      ['A daily copy job on EC2', 'You manage a server, and the copies are late.'],
    ],
  },
  {
    q: 'A company has many VPCs, one for each department, and wants to connect them all in a simple way. Which service fits?',
    domain: CONCEPTS,
    right: [['AWS Transit Gateway', 'Each VPC connects once to a central hub.']],
    wrong: [
      ['AWS Direct Connect', 'It links your own site to AWS.'],
      ['AWS Site-to-Site VPN', 'It links your own site to AWS.'],
      ['VPC peering', 'It joins only two VPCs, so many VPCs need a very large number of links.'],
    ],
  },
  {
    q: 'A remote site has a slow internet line and must move a very large amount of data to AWS. Which service is made for this?',
    domain: TECH,
    right: [['AWS Snowball', 'The data travels on a physical device, so the slow line does not matter.']],
    wrong: [
      ['AWS VPN', 'It uses the same slow line.'],
      ['AWS Direct Connect', 'It takes weeks to install, and a remote site may not get it.'],
      ['AWS Transit Gateway', 'It connects networks.'],
    ],
    note: 'Snowball Edge is now closed to new customers. They can take their own disks to an AWS Data Transfer Terminal.',
  },
  {
    q: 'Employees travel a lot and do not want to carry an extra device for MFA. What fits?',
    domain: SECURITY,
    right: [['A virtual MFA app on the phone', 'The app shows a code, and there is nothing more to carry.']],
    wrong: [
      ['A hardware MFA token', 'It is an extra device.'],
      ['A "soft token" MFA device', 'AWS has no option with this name.'],
      ['A U2F security key', 'It is a USB device that you must carry.'],
    ],
    note: 'A passkey on a phone or laptop also works without an extra device.',
  },
  {
    q: 'Which of these belongs to the AWS global infrastructure?',
    domain: CONCEPTS,
    right: [['AWS Region', 'The infrastructure is made of Regions, Availability Zones and edge locations.']],
    wrong: [
      ['Subnet', 'It is a part of your own network.'],
      ['VPN', 'It is a type of connection.'],
      ['VPC', 'It is your own network inside a Region.'],
    ],
  },
  {
    q: 'In which Region does CloudWatch keep billing metrics?',
    domain: BILLING,
    right: [['US East (N. Virginia), us-east-1', 'Billing data for the whole world is stored there, so create billing alarms in this Region.']],
    wrong: [
      ['The Region where the account was opened', 'An account does not belong to one Region.'],
      ['The Region where the resource runs', 'Other metrics are there, but billing metrics are not.'],
      ['US West (N. California), us-west-1', 'It is us-east-1.'],
    ],
  },
  {
    q: 'What is the biggest discount that Reserved Instances can give compared with On-Demand?',
    domain: BILLING,
    right: [['72%', 'This is the maximum for Reserved Instances.']],
    wrong: [
      ['40%', 'The maximum is higher.'],
      ['50%', 'The maximum is higher.'],
      ['90%', 'This is the maximum for Spot Instances.'],
    ],
  },
  {
    q: 'A company wants to move its systems from a US Region to a Region in Europe. What is the right way?',
    domain: TECH,
    right: [['Create new resources in Europe and then move the data and apps', 'Resources belong to a Region, so you build again and migrate.']],
    wrong: [
      ['Let CloudFormation move everything', 'It can create the same resources again, but it does not move data or apps.'],
      ['Let Database Migration Service move everything', 'It moves only databases.'],
      ['Ask AWS Support to move everything', 'Support does not do this.'],
    ],
  },
  {
    q: 'A research company wants a smart search tool over its old PDFs, Word files and text files. Which service is made for this?',
    domain: TECH,
    right: [['Amazon Kendra', 'It is a search service that understands questions and finds the best documents.']],
    wrong: [
      ['Amazon Personalize', 'It makes recommendations for users.'],
      ['Amazon Comprehend', 'It finds meaning in text but is not a search tool.'],
      ['Amazon Lex', 'It builds chatbots.'],
    ],
    note: 'Since 30 July 2026, Kendra is closed to new customers. AWS now suggests Amazon Bedrock knowledge bases. Practice questions may still use Kendra.',
  },
  {
    q: 'A company wants all server logs in one place, from EC2 and from its own data center. What is best?',
    domain: SECURITY,
    right: [['CloudWatch Logs for both', 'The CloudWatch agent runs on EC2 and on on-premises servers.']],
    wrong: [
      ['CloudTrail for EC2, CloudWatch Logs for on-premises', 'CloudTrail records API calls, not server logs.'],
      ['CloudWatch Logs for EC2, CloudTrail for on-premises', 'CloudTrail cannot collect server logs.'],
      ['Lambda to send all logs to CloudWatch', 'It is more work. The agent already does this.'],
    ],
  },
  {
    q: 'From where can EC2 instances reach files in Amazon EFS?',
    domain: TECH,
    right: [['From many zones, Regions and VPCs', 'Other zones work directly. Other VPCs and Regions work when the networks are connected, for example by peering.']],
    wrong: [
      ['From many zones and VPCs, but not other Regions', 'Other Regions work through a network connection.'],
      ['From many zones, but not other VPCs or Regions', 'Connected VPCs and Regions work too.'],
      ['From one zone only', 'Standard EFS works in many zones.'],
    ],
  },
  {
    q: 'Which two are highly available without any extra work from you?',
    domain: TECH,
    right: [
      ['Amazon EFS', 'Standard EFS keeps data in several zones.'],
      ['Amazon DynamoDB', 'It keeps copies in three zones.'],
    ],
    wrong: [
      ['Subnet', 'It is in one zone.'],
      ['Instance store', 'It is on one server.'],
      ['Amazon EBS', 'A volume is in one zone.'],
    ],
  },
  {
    q: 'A CTO wants detailed cost reports, hour by hour, saved in an S3 bucket. Which service does this?',
    domain: BILLING,
    right: [['AWS Cost and Usage Report', 'It has the most detail, by hour, day or month, and is delivered to S3.']],
    wrong: [
      ['AWS Pricing Calculator', 'It only makes estimates.'],
      ['AWS Budgets', 'It sends alerts.'],
      ['AWS Cost Explorer', 'It shows charts and does not save reports to S3.'],
    ],
  },
  {
    q: 'For an audit, a company must show how its EC2 instances were configured in the past. Which service fits?',
    domain: SECURITY,
    right: [['AWS Config', 'It keeps the configuration history and checks it against rules.']],
    wrong: [
      ['Amazon Macie', 'It finds personal data in S3.'],
      ['Amazon GuardDuty', 'It finds threats.'],
      ['AWS CloudTrail', 'It shows who made API calls, not the full past settings.'],
    ],
  },
  {
    q: 'Which service is an in-memory data store with very low latency?',
    domain: TECH,
    right: [['Amazon ElastiCache', 'It keeps data in memory with Valkey, Redis OSS or Memcached.']],
    wrong: [
      ['Amazon RDS', 'It keeps data on disk.'],
      ['Amazon DynamoDB', 'It is fast, but it is not in-memory. DAX adds a memory cache to it.'],
      ['Amazon Athena', 'It runs SQL on files in S3.'],
    ],
  },
  {
    q: 'What connects a VPC to Amazon S3 privately?',
    domain: SECURITY,
    right: [['VPC endpoint', 'Traffic stays in the AWS network and does not use the internet.']],
    wrong: [
      ['AWS Direct Connect', 'It links your own site to AWS.'],
      ['Amazon API Gateway', 'It is for building APIs.'],
      ['AWS Transit Gateway', 'It joins VPCs and networks.'],
    ],
  },
  {
    q: 'When is EFS Standard-Infrequent Access the best choice?',
    domain: TECH,
    right: [['Files kept for audits that are rarely opened but must be available', 'Storage is cheap, and the files can still be opened at once.']],
    wrong: [
      ['Data kept in only one zone', 'This is EFS One Zone.'],
      ['Object storage with fast access', 'This is S3. EFS stores files.'],
      ['The boot disk of an EC2 instance', 'A boot disk must be EBS or instance store.'],
    ],
  },
  {
    q: 'Which cloud feature lets you develop, test and launch apps quickly?',
    domain: CONCEPTS,
    right: [['Agility', 'You get what you need in minutes, so you can try new ideas quickly.']],
    wrong: [
      ['Cost savings', 'This is about money, not speed.'],
      ['Elasticity', 'This is about following demand.'],
      ['Going global in minutes', 'This is about reaching other places.'],
    ],
  },
  {
    q: 'A science app on EC2 needs fast temporary space for its cache. Which storage is best?',
    domain: TECH,
    right: [['Instance store', 'It is very fast and temporary, which is right for a cache.']],
    wrong: [
      ['Amazon EFS', 'It is a network file system, so it is slower.'],
      ['Amazon S3', 'It is object storage, not a local disk.'],
      ['Amazon EBS', 'It keeps data, which a cache does not need, and it is slower than a local disk.'],
    ],
  },
]
