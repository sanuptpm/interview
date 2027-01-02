import { BILLING, CONCEPTS, SECURITY, TECH } from './domains.js'

export default [
  {
    q: 'What is NOT a job of Amazon Inspector?',
    domain: SECURITY,
    right: [['Following configuration changes', 'This is the job of AWS Config.']],
    wrong: [
      ['Checking the OS for known vulnerabilities', 'Inspector does this.'],
      ['Checking for unwanted network access', 'Inspector does this.'],
      ['Running security checks automatically', 'Inspector does this.'],
    ],
  },
  {
    q: 'A team new to AWS wants a simple test server at a low, fixed monthly price. Which service fits?',
    domain: TECH,
    right: [['Amazon Lightsail', 'It is easy to start and has fixed monthly plans.']],
    wrong: [
      ['AWS CloudFormation', 'It creates resources from templates and is harder for beginners.'],
      ['Amazon EC2', 'It is powerful, but there is more to set up and the price is not fixed.'],
      ['Amazon ECS', 'It is for containers and needs more knowledge.'],
    ],
  },
  {
    q: 'Which two are best practices with AWS Organizations?',
    domain: BILLING,
    right: [
      ['Limit accounts with service control policies', 'An SCP sets the most that an account can do.'],
      ['Create one account for each department', 'Cost and access are then clearly separated.'],
    ],
    wrong: [
      ['Turn off CloudTrail in some accounts', 'Keep it on in all accounts for audits.'],
      ['Never use tags for billing', 'Tags help you to split the cost.'],
      ['Do not automate the creation of accounts', 'Automation is a good use of Organizations.'],
    ],
  },
  {
    q: 'Which two things decide the price of an EBS volume?',
    domain: BILLING,
    right: [
      ['The IOPS you provision', 'On some volume types you pay for extra IOPS.'],
      ['The volume type', 'SSD and HDD types have different prices.'],
    ],
    wrong: [
      ['The type of data', 'AWS does not look at what you store.'],
      ['Data coming in', 'This is free.'],
      ['The EC2 instance type', 'It changes the EC2 price, not the EBS price.'],
    ],
    note: 'The size of the volume in GB is the other main part.',
  },
  {
    q: 'Which tool gives advice on performance, service limits and cost?',
    domain: SECURITY,
    right: [['AWS Trusted Advisor', 'It checks your account in these areas and also for security.']],
    wrong: [
      ['Amazon Inspector', 'It covers only vulnerabilities.'],
      ['Amazon CloudWatch', 'It shows metrics but does not give this advice.'],
      ['AWS Health Dashboard', 'It shows the status of AWS services.'],
    ],
  },
  {
    q: 'Employees travel between offices around the world. What must a company change in IAM so they can sign in everywhere?',
    domain: SECURITY,
    right: [['Nothing, because IAM is global', 'A user works in every Region.']],
    wrong: [
      ['Create special global permissions', 'This is not needed.'],
      ['Create a user for each person in every Region', 'IAM users do not belong to a Region.'],
      ['Let employees use the accounts of others', 'Never share accounts.'],
    ],
  },
  {
    q: 'Which of these tasks is yours, not the job of AWS?',
    domain: SECURITY,
    right: [['Setting the firewall and network rules of EC2', 'You write the security group rules.']],
    wrong: [
      ['Running DynamoDB servers', 'AWS runs them.'],
      ['Protecting the hardware', 'AWS does this.'],
      ['Securing edge locations', 'AWS does this.'],
    ],
  },
  {
    q: 'For which two tasks do AWS and the customer both have a part?',
    domain: SECURITY,
    right: [
      ['Configuration management', 'AWS configures its devices, and you configure your systems.'],
      ['Operating system configuration', 'AWS looks after the host OS, and you look after the guest OS.'],
    ],
    wrong: [
      ['Customer data', 'This is only yours.'],
      ['Destroying old disks', 'Only AWS does this.'],
      ['Data center security', 'Only AWS does this.'],
    ],
  },
  {
    q: 'Which two costs belong in a Total Cost of Ownership (TCO) comparison?',
    domain: BILLING,
    right: [
      ['Power and cooling', 'You pay for these in your own data center.'],
      ['Server administration', 'People who look after the servers are a real cost.'],
    ],
    wrong: [
      ['The number of users', 'This is not a cost.'],
      ['Advertising for the app', 'It is the same with or without AWS.'],
      ['Electronic devices in the office', 'You need them in both cases.'],
    ],
  },
  {
    q: 'Which two actions reduce the cost of EC2?',
    domain: BILLING,
    right: [
      ['Use Auto Scaling to match demand', 'You do not pay for servers that do nothing.'],
      ['Buy Reserved Instances', 'You get a large discount for steady use.'],
    ],
    wrong: [
      ['Move to bigger instances', 'Bigger instances cost more.'],
      ['Build your own servers', 'This is the cost you want to leave behind.'],
      ['Buy a higher support plan', 'This adds cost.'],
    ],
  },
  {
    q: 'Which of these is a good design principle for the cloud?',
    domain: CONCEPTS,
    right: [['Automate', 'Automation makes systems repeatable, faster and with fewer mistakes.']],
    wrong: [
      ['Couple the parts tightly', 'Use loose coupling, so one failure does not stop everything.'],
      ['Think about security last', 'Build security in from the start.'],
      ['Think in servers, not services', 'Prefer managed services.'],
    ],
  },
  {
    q: 'What is the main use of Amazon GuardDuty?',
    domain: TECH,
    right: [['Finding threats and malicious activity in your accounts', 'It reads logs and reports strange behavior.']],
    wrong: [
      ['Blocking SQL injection', 'This is AWS WAF.'],
      ['Filtering traffic between VPCs', 'This is AWS Network Firewall.'],
      ['Encrypting traffic with certificates', 'AWS Certificate Manager gives the certificates.'],
    ],
  },
  {
    q: 'Which service stores messages between app components until they are read, at any volume?',
    domain: TECH,
    right: [['Amazon SQS', 'It is a queue: messages wait until the other part takes them.']],
    wrong: [
      ['Amazon SNS', 'It pushes messages at once and does not store them for later.'],
      ['AWS Elastic Beanstalk', 'It deploys web apps.'],
      ['AWS Organizations', 'It manages accounts.'],
    ],
  },
  {
    q: 'A company wants to move an old app to AWS as fast as possible, with no changes. Which migration strategy is this?',
    domain: CONCEPTS,
    right: [['Rehost', 'This is "lift and shift": the app moves as it is, usually to EC2.']],
    wrong: [
      ['Repurchase', 'You replace the app with another product.'],
      ['Replatform', 'You make small changes, such as a managed database.'],
      ['Refactor', 'You redesign the app, which takes the longest.'],
    ],
  },
  {
    q: 'A team has 300 microservices and wants automatic code reviews. Which service was made for this?',
    domain: TECH,
    right: [['Amazon CodeGuru', 'CodeGuru Reviewer finds problems in code, and its Profiler finds slow code.']],
    wrong: [
      ['AWS CodeBuild', 'It builds and tests code but does not review it.'],
      ['AWS Trusted Advisor', 'It checks an AWS account, not code.'],
      ['AWS X-Ray', 'It traces requests in a running app.'],
    ],
    note: 'Since 7 November 2025, CodeGuru Reviewer accepts no new repositories. Practice questions may still use it.',
  },
  {
    q: 'In the AWS CAF, where does strategy management belong?',
    domain: CONCEPTS,
    right: [['Business perspective', 'It links cloud work to business goals.']],
    wrong: [
      ['Operations perspective', 'It is about running services.'],
      ['Platform perspective', 'It is about building the platform.'],
      ['People perspective', 'It is about skills, culture and change.'],
    ],
  },
  {
    q: 'What area does one VPC cover?',
    domain: TECH,
    right: [['All Availability Zones in one Region', 'You create a VPC in a Region and place subnets in its zones.']],
    wrong: [
      ['All Regions in one zone', 'A zone is inside a Region.'],
      ['All zones in all Regions', 'A VPC stays in one Region.'],
      ['All subnets in all Regions', 'A VPC has only its own subnets.'],
    ],
  },
  {
    q: 'Where does AWS store EBS snapshots?',
    domain: TECH,
    right: [['Amazon S3', 'AWS keeps them in S3 storage that it manages. You do not see them in your own buckets.']],
    wrong: [
      ['Amazon EC2', 'It is compute.'],
      ['Amazon RDS', 'It is a database service.'],
      ['Amazon EFS', 'It is a shared file system.'],
    ],
    note: 'Snapshots belong to a Region, so you can create a volume from one in any zone of that Region.',
  },
  {
    q: 'A team must run hundreds of thousands of batch jobs at a low cost. Which service plans and runs them?',
    domain: TECH,
    right: [['AWS Batch', 'It queues the jobs and starts the right amount of compute, also with Spot.']],
    wrong: [
      ['AWS Fargate', 'It runs containers but does not plan batch jobs by itself.'],
      ['Amazon Lightsail', 'It is for small, simple servers.'],
      ['AWS Lambda', 'It stops after 15 minutes, which is too short for many batch jobs.'],
    ],
  },
  {
    q: 'Which two are always the responsibility of AWS?',
    domain: SECURITY,
    right: [
      ['Security of the data centers', 'AWS owns and protects the buildings.'],
      ['Keeping the network working', 'AWS runs the cables and network devices.'],
    ],
    wrong: [
      ['Encrypting application data', 'You decide this.'],
      ['Setting up IAM roles', 'You do this.'],
      ['Patching the guest OS', 'You do this on EC2.'],
    ],
  },
  {
    q: 'Which two terms can you choose for an EC2 Reserved Instance?',
    domain: TECH,
    right: [
      ['3 years', 'This term has the bigger discount.'],
      ['1 year', 'This is the shorter term.'],
    ],
    wrong: [
      ['2 years', 'This is not offered.'],
      ['5 years', 'This is not offered.'],
      ['6 months', 'This is not offered.'],
    ],
  },
  {
    q: 'A lab must be told when the configuration of a resource changes. Which service helps?',
    domain: SECURITY,
    right: [['AWS Config', 'It records changes and can send a notification through SNS.']],
    wrong: [
      ['Amazon Inspector', 'It looks for vulnerabilities.'],
      ['AWS Trusted Advisor', 'It gives advice and does not follow every change.'],
      ['AWS Secrets Manager', 'It stores secrets.'],
    ],
  },
  {
    q: 'Where can you subscribe to an RSS feed about problems with AWS services?',
    domain: TECH,
    right: [['AWS Health Dashboard: service health', 'The public status page has RSS feeds.']],
    wrong: [
      ['Amazon SNS', 'It sends your own notifications.'],
      ['AWS Lambda', 'It runs code.'],
      ['AWS Health Dashboard: your account health', 'It shows your own events, usually sent through EventBridge.'],
    ],
  },
  {
    q: 'A team wants to break parts of its app on purpose, to see if it survives. Which service does this?',
    domain: TECH,
    right: [['AWS Fault Injection Service (FIS)', 'It runs controlled failures, such as stopping some instances.']],
    wrong: [
      ['Amazon GuardDuty', 'It finds threats.'],
      ['AWS Trusted Advisor', 'It gives advice.'],
      ['Amazon Inspector', 'It finds vulnerabilities.'],
    ],
    note: 'This is called chaos engineering. The old name of FIS is Fault Injection Simulator.',
  },
  {
    q: 'Which statement about EBS volumes is WRONG?',
    domain: TECH,
    right: [['A volume can be in several Availability Zones', 'This is wrong: a volume stays in one zone.']],
    wrong: [
      ['A volume is normally attached to one instance at a time', 'This is true. Only some io1 and io2 volumes can attach to more.'],
      ['A volume can keep its data after the instance is terminated', 'This is true, if "delete on termination" is off.'],
      ['A volume belongs to one zone', 'This is true.'],
    ],
  },
  {
    q: 'A company needs a private, high-bandwidth connection from its data centers to AWS. What should it choose?',
    domain: SECURITY,
    right: [['AWS Direct Connect', 'It is a dedicated line with steady, high speed.']],
    wrong: [
      ['AWS Site-to-Site VPN', 'It uses the internet, so the speed is lower and changes.'],
      ['VPC peering', 'It joins two VPCs.'],
      ['VPC endpoints', 'They connect a VPC to AWS services.'],
    ],
  },
  {
    q: 'Which of these can create and manage encryption keys?',
    domain: SECURITY,
    right: [['AWS CloudHSM', 'It gives you your own hardware for making and using keys.']],
    wrong: [
      ['AWS Secrets Manager', 'It stores passwords, not encryption keys.'],
      ['Amazon Inspector', 'It looks for vulnerabilities.'],
      ['Amazon GuardDuty', 'It looks for threats.'],
    ],
    note: 'AWS KMS also does this and is easier. It is not in this list.',
  },
  {
    q: 'Which serverless service prepares data for analytics?',
    domain: TECH,
    right: [['AWS Glue', 'It finds, cleans and joins data. This is called ETL: extract, transform, load.']],
    wrong: [
      ['Amazon EMR', 'It is for big data frameworks and normally uses clusters.'],
      ['Amazon Redshift', 'It stores and queries the data that is already prepared.'],
      ['Amazon Athena', 'It queries data in S3.'],
    ],
  },
  {
    q: 'You give an EC2 instance more CPU and RAM. What is this?',
    domain: CONCEPTS,
    right: [['Vertical scaling', 'One server becomes bigger.']],
    wrong: [
      ['Horizontal scaling', 'This means adding more servers.'],
      ['Handling more data', 'This may be a reason, but it is not the name.'],
      ['Loose coupling', 'This means parts that do not depend on each other.'],
    ],
  },
  {
    q: 'A shop wants a customer service chatbot that understands natural language. Which service fits?',
    domain: TECH,
    right: [['Amazon Lex', 'It builds chatbots for text and voice.']],
    wrong: [
      ['Amazon SageMaker', 'You would have to build your own model.'],
      ['Amazon Comprehend', 'It finds meaning in text but does not hold a conversation.'],
      ['Amazon Rekognition', 'It works with images and video.'],
    ],
  },
  {
    q: 'You want to deploy the same resources in all Regions and accounts from a template. Which service does this?',
    domain: TECH,
    right: [['AWS CloudFormation', 'One template can be used again anywhere, and StackSets reach many accounts and Regions.']],
    wrong: [
      ['AWS CodeDeploy', 'It releases app code.'],
      ['AWS Directory Service', 'It is for Microsoft Active Directory.'],
      ['Amazon Lightsail', 'It is for simple servers.'],
    ],
  },
  {
    q: 'How can a company move S3 objects to cheaper classes with a set of rules?',
    domain: TECH,
    right: [['S3 Lifecycle configuration', 'For example: after 30 days move to Standard-IA, and after one year delete.']],
    wrong: [
      ['S3 bucket policies', 'They control access.'],
      ['S3 Cross-Region Replication', 'It copies objects to another Region.'],
      ['S3 Transfer Acceleration', 'It makes uploads faster.'],
    ],
  },
  {
    q: 'A company must keep sensitive data in its own data center but wants to use AWS for the rest. Which model is this?',
    domain: CONCEPTS,
    right: [['Hybrid cloud', 'It joins your own data center with the cloud.']],
    wrong: [
      ['Private cloud', 'Everything would be on your own infrastructure.'],
      ['Public cloud', 'Everything would be in AWS.'],
      ['On-premises', 'Nothing would be in the cloud.'],
    ],
  },
  {
    q: 'A database is slow because of very many reads. Which service takes load off it?',
    domain: TECH,
    right: [['Amazon ElastiCache', 'Common answers are kept in memory, so the database gets fewer reads.']],
    wrong: [
      ['AWS Glue', 'It prepares data for analytics.'],
      ['Amazon RDS', 'This is the kind of database that needs help.'],
      ['Amazon EMR', 'It is for big data jobs.'],
    ],
  },
  {
    q: 'A company wants a second backup copy of its on-premises data in S3, cheap but quick to open. Which class fits?',
    domain: TECH,
    right: [['S3 One Zone-IA', 'It is a second copy, so one zone is enough, and access is immediate.']],
    wrong: [
      ['S3 Standard-IA', 'It is fast but costs more than One Zone-IA.'],
      ['S3 Standard', 'It is for data used often and costs more.'],
      ['S3 Glacier Deep Archive', 'It is the cheapest, but you wait hours.'],
    ],
  },
  {
    q: 'An app runs on EC2 in Sydney. The company wants the same instances in a Region in Europe. What does it need?',
    domain: TECH,
    right: [['An Amazon Machine Image (AMI)', 'Make an AMI, copy it to the other Region and launch from it.']],
    wrong: [
      ['An EBS volume snapshot', 'It copies only a disk, not the full launch settings.'],
      ['Elastic Load Balancing', 'It shares traffic.'],
      ['AWS Lambda', 'It runs functions.'],
    ],
  },
  {
    q: 'A company will reserve EC2 for three years but expects its needs to change. Which Reserved Instance fits?',
    domain: BILLING,
    right: [['Convertible', 'You can exchange it for another instance family, OS or size.']],
    wrong: [
      ['Standard', 'The discount is bigger, but you cannot change the instance family.'],
      ['Scheduled', 'It was for fixed times and is no longer sold.'],
      ['Adaptable', 'This type does not exist.'],
    ],
  },
  {
    q: 'What are two benefits of Elastic Load Balancing?',
    domain: CONCEPTS,
    right: [
      ['Fault tolerance', 'It stops sending traffic to unhealthy targets.'],
      ['High availability', 'It spreads traffic over several zones.'],
    ],
    wrong: [
      ['Storage', 'It does not store data.'],
      ['Lower cost', 'It is an extra service that you pay for.'],
      ['Agility', 'This is a benefit of the cloud in general.'],
    ],
  },
  {
    q: 'Which service is for building and training your own machine learning models?',
    domain: TECH,
    right: [['Amazon SageMaker', 'It has the tools to build, train and deploy models. It is now called SageMaker AI.']],
    wrong: [
      ['Amazon Comprehend', 'It is a ready service for text.'],
      ['Amazon Connect', 'It is a call center service.'],
      ['Amazon Polly', 'It is a ready service for speech.'],
    ],
  },
  {
    q: 'Which two things can Amazon CloudWatch monitor?',
    domain: TECH,
    right: [
      ['Application performance', 'For example, response time and errors.'],
      ['Resource use', 'For example, the CPU of an EC2 instance.'],
    ],
    wrong: [
      ['API access by users', 'CloudTrail records this.'],
      ['The health of AWS services', 'The Health Dashboard shows this.'],
      ['Account management', 'AWS Organizations does this.'],
    ],
  },
  {
    q: 'A growing startup must find and protect sensitive data in a large amount of files. Which managed service helps?',
    domain: SECURITY,
    right: [['Amazon Macie', 'It finds sensitive data in S3 automatically.']],
    wrong: [
      ['AWS Artifact', 'It has compliance reports.'],
      ['AWS Secrets Manager', 'It stores secrets that you give it.'],
      ['AWS KMS', 'It manages keys but does not find data.'],
    ],
  },
  {
    q: 'Which IAM tool shows which services a user can reach and when they last used them?',
    domain: SECURITY,
    right: [['IAM access advisor', 'It helps you to remove permissions that are not used.']],
    wrong: [
      ['MFA', 'It is a second proof at sign-in.'],
      ['IAM credentials report', 'It shows passwords, keys and MFA, not permissions.'],
      ['IAM policy', 'It gives permissions but is not a review tool.'],
    ],
    note: 'In the console this is now the "Last Accessed" tab.',
  },
  {
    q: 'Which two are benefits of using the AWS Cloud?',
    domain: CONCEPTS,
    right: [
      ['More speed and agility', 'Resources are ready in minutes.'],
      ['No more guessing about capacity', 'You scale with real demand.'],
    ],
    wrong: [
      ['Limited scaling', 'The cloud scales very well.'],
      ['Paying everything in advance', 'It is the opposite: you pay as you go.'],
      ['AWS takes care of security IN the cloud', 'That part is yours. AWS takes care of security OF the cloud.'],
    ],
  },
  {
    q: 'A company wants a record of all requests made to an S3 bucket. Which S3 feature helps?',
    domain: SECURITY,
    right: [['S3 server access logs', 'They record who made each request, when and what was asked.']],
    wrong: [
      ['S3 Cross-Region Replication', 'It copies objects.'],
      ['S3 bucket policies', 'They allow or deny access but keep no record.'],
      ['S3 Versioning', 'It keeps old versions of objects.'],
    ],
  },
  {
    q: 'Which service adds sign-up and sign-in to your web or mobile app?',
    domain: TECH,
    right: [['Amazon Cognito', 'It manages the users of your app and supports sign-in with Google and others.']],
    wrong: [
      ['IAM', 'It is for people and services that use AWS, not for your app users.'],
      ['AWS Organizations', 'It manages accounts.'],
      ['AWS IAM Identity Center', 'It is for employees who need several AWS accounts and apps.'],
    ],
  },
  {
    q: 'A company wants automatic, secure online transfers from on-premises storage to AWS, again and again, copying only what changed. What fits best?',
    domain: TECH,
    right: [['AWS DataSync', 'It copies data on a schedule over the network and sends only the changes.']],
    wrong: [
      ['AWS Snowball', 'It is a physical device for one large move.'],
      ['AWS Storage Gateway', 'It gives on-premises apps access to AWS storage. It is not a transfer tool.'],
      ['AWS Snowball Edge', 'It is a physical device, not an online tool.'],
    ],
  },
  {
    q: 'Which two does Amazon Route 53 offer?',
    domain: TECH,
    right: [
      ['Health checks', 'It checks your endpoints and can send traffic to healthy ones.'],
      ['Domain registration', 'You can buy a domain name there.'],
    ],
    wrong: [
      ['Transfer acceleration', 'This is an S3 feature.'],
      ['Load balancing', 'This is Elastic Load Balancing.'],
      ['IP routing', 'This is done by route tables. Route 53 answers DNS questions.'],
    ],
  },
  {
    q: 'Where do you get the most complete billing details for last month?',
    domain: BILLING,
    right: [['AWS Cost and Usage Report', 'It lists every charge in the most detail.']],
    wrong: [
      ['AWS Budgets', 'It sends alerts.'],
      ['AWS Cost Explorer', 'It gives a good view in charts, but with less detail.'],
      ['AWS Pricing Calculator', 'It makes estimates for the future.'],
    ],
  },
  {
    q: 'What describes AWS Elastic Beanstalk best?',
    domain: TECH,
    right: [['A PaaS for deploying and scaling web apps', 'You bring the code, and it sets up the servers, load balancer and scaling.']],
    wrong: [
      ['Infrastructure as code for any resource', 'This is CloudFormation.'],
      ['A PaaS for modelling any infrastructure', 'It is for web apps, not for all infrastructure.'],
      ['An IaaS for deploying web apps', 'It is PaaS. EC2 is IaaS.'],
    ],
  },
  {
    q: 'For a managed VPN between a company and AWS, what is set up on the company side?',
    domain: TECH,
    right: [['A customer gateway', 'It is the company\'s VPN device, such as a router or firewall.']],
    wrong: [
      ['A VPC interface endpoint', 'It is inside AWS, for private access to services.'],
      ['A security group', 'It is a firewall inside AWS.'],
      ['A virtual private gateway', 'It is on the AWS side of the VPN.'],
    ],
  },
  {
    q: 'Which action follows the Security pillar of the Well-Architected Framework?',
    domain: CONCEPTS,
    right: [['Encrypt data with AWS KMS', 'Protecting data is a main part of this pillar.']],
    wrong: [
      ['Automate operations with CloudFormation', 'This is closer to Operational Excellence.'],
      ['Follow spending with Cost Explorer', 'This is Cost Optimization.'],
      ['Measure efficiency with CloudWatch', 'This is Performance Efficiency.'],
    ],
  },
  {
    q: 'Which EC2 Auto Scaling feature gives fault tolerance?',
    domain: CONCEPTS,
    right: [['It replaces unhealthy instances', 'A failed instance is removed and a new one is started.']],
    wrong: [
      ['It changes the number of instances to save money', 'This is cost management.'],
      ['It keeps the right amount of capacity', 'This is about matching demand.'],
      ['It shares traffic between instances', 'A load balancer does this.'],
    ],
  },
  {
    q: 'How can you block traffic from one specific IP address?',
    domain: SECURITY,
    right: [['Network ACL', 'It can have a deny rule for an IP address.']],
    wrong: [
      ['Amazon GuardDuty', 'It reports threats but does not block them itself.'],
      ['Security group', 'It has only allow rules.'],
      ['VPC Flow Logs', 'They only record traffic.'],
    ],
  },
  {
    q: 'Which service gives trusted users short-lived credentials for AWS?',
    domain: SECURITY,
    right: [['AWS Security Token Service (STS)', 'It creates temporary keys that end after some time.']],
    wrong: [
      ['AWS WAF', 'It filters web requests.'],
      ['AWS IAM Identity Center', 'It gives employees one sign-in. STS creates the temporary keys behind it.'],
      ['Amazon Cognito', 'It is for the users of your app.'],
    ],
  },
  {
    q: 'How is a Windows On-Demand EC2 instance billed?',
    domain: BILLING,
    right: [['By the second', 'Linux and Windows are billed per second, with a minimum of 60 seconds.']],
    wrong: [
      ['By the day', 'AWS does not bill EC2 by the day.'],
      ['By the hour', 'This was true in the past. Some other systems still use it.'],
      ['By the minute', 'The unit is a second. Only the minimum is one minute.'],
    ],
  },
  {
    q: 'You want to define infrastructure in Python or JavaScript, not in YAML. What do you use?',
    domain: TECH,
    right: [['AWS CDK', 'You write normal code, and it creates a CloudFormation template.']],
    wrong: [
      ['AWS Elastic Beanstalk', 'It deploys web apps.'],
      ['AWS CloudFormation', 'You write templates in YAML or JSON.'],
      ['AWS CodeBuild', 'It builds and tests code.'],
    ],
  },
  {
    q: 'Which two are principles of the Operational Excellence pillar?',
    domain: CONCEPTS,
    right: [
      ['Make small, frequent changes that can be undone', 'A small change is easy to fix if it goes wrong.'],
      ['Expect failure', 'Think about what can go wrong and practise for it.'],
    ],
    wrong: [
      ['Recover from failure automatically', 'This is in the Reliability pillar.'],
      ['Use serverless architectures', 'This is in the Performance Efficiency pillar.'],
      ['Enable traceability', 'This is in the Security pillar.'],
    ],
  },
  {
    q: 'A film site wants to suggest movies to each user from what they watched before. Which service is made for this?',
    domain: TECH,
    right: [['Amazon Personalize', 'It makes recommendations from the history of your users.']],
    wrong: [
      ['Amazon Comprehend', 'It finds meaning in text.'],
      ['Amazon Customize', 'This service does not exist.'],
      ['Amazon SageMaker', 'You could build it there, but with much more work.'],
    ],
  },
  {
    q: 'Employees need one sign-in for several AWS accounts. Which service does this?',
    domain: TECH,
    right: [['AWS IAM Identity Center', 'It gives single sign-on to many AWS accounts and apps. Its old name was AWS SSO.']],
    wrong: [
      ['IAM', 'Its users belong to one account.'],
      ['Amazon Cognito', 'It is for the users of your own app.'],
      ['AWS CLI', 'It is a command tool.'],
    ],
  },
  {
    q: 'Which service helps you to choose the best Savings Plan?',
    domain: BILLING,
    right: [['AWS Cost Explorer', 'It studies your past use and recommends a Savings Plan.']],
    wrong: [
      ['AWS Cost and Usage Report', 'It is raw data without recommendations.'],
      ['AWS Pricing Calculator', 'It estimates cost but does not know your past use.'],
      ['AWS Budgets', 'It sends alerts.'],
    ],
  },
  {
    q: 'A startup wants to look only after its apps, not the infrastructure. Which cloud type is this?',
    domain: CONCEPTS,
    right: [['Platform as a Service (PaaS)', 'The provider runs the servers and OS, and you deploy your app.']],
    wrong: [
      ['On-premises', 'You manage everything yourself.'],
      ['Software as a Service (SaaS)', 'You use a finished app and do not deploy your own.'],
      ['Infrastructure as a Service (IaaS)', 'You still manage the OS.'],
    ],
  },
  {
    q: 'What is the simplest way to see AWS cost for each department?',
    domain: BILLING,
    right: [['Tag the resources with the department', 'Activate the tag as a cost allocation tag, and reports show the cost for each one.']],
    wrong: [
      ['Create an account for each department', 'It works, but it is much more work.'],
      ['Use one account for all and share it', 'Then you cannot see who spent what.'],
      ['Create a VPC for each department', 'A VPC separates networks, not costs.'],
    ],
  },
  {
    q: 'Which service can inspect web requests that go through a CloudFront distribution?',
    domain: TECH,
    right: [['AWS WAF', 'You attach it to CloudFront, and it checks each request at the edge.']],
    wrong: [
      ['Amazon GuardDuty', 'It reads logs and does not inspect web requests.'],
      ['Amazon Inspector', 'It scans servers, containers and functions.'],
      ['Elastic Load Balancing', 'It shares traffic but does not look for attacks.'],
    ],
  },
  {
    q: 'Which service lets you see and manage all your servers from one place and find problems quickly?',
    domain: SECURITY,
    right: [['AWS Systems Manager', 'It shows your servers, runs commands on them and patches them.']],
    wrong: [
      ['AWS Trusted Advisor', 'It gives advice but does not operate servers.'],
      ['Amazon Inspector', 'It only looks for vulnerabilities.'],
      ['AWS Health Dashboard', 'It shows problems on the AWS side.'],
    ],
  },
  {
    q: 'Older support plans: which was the cheapest with enhanced technical support from Cloud Support Engineers?',
    domain: BILLING,
    right: [['Business', 'It gave 24/7 phone, web and chat access to these engineers.']],
    wrong: [
      ['Developer', 'It had only web cases in business hours.'],
      ['Enterprise', 'It includes this, but it costs much more.'],
      ['Basic', 'It has no technical support.'],
    ],
    note: 'Business ended on 1 January 2027. Business Support+ replaces it.',
  },
]
