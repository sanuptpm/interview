import { BILLING, CONCEPTS, SECURITY, TECH } from './domains.js'

export default [
  {
    q: 'Shield Advanced gives extra DDoS protection for which two of these?',
    domain: SECURITY,
    right: [
      ['AWS Global Accelerator', 'Shield Advanced can protect Global Accelerator, CloudFront, Route 53, load balancers and EC2 Elastic IPs.'],
      ['Amazon Route 53', 'DNS is a common DDoS target, so Route 53 hosted zones can be protected.'],
    ],
    wrong: [
      ['AWS Elastic Beanstalk', 'Beanstalk is a deployment tool. You protect the load balancer or IP that it creates, not Beanstalk.'],
      ['AWS CloudFormation', 'It creates resources from a template and receives no user traffic.'],
      ['Amazon API Gateway', 'It is not a direct Shield Advanced resource. Put CloudFront in front of it and protect that.'],
    ],
  },
  {
    q: 'A company wants to create its own encryption keys for AWS services and control how they are used. What should it choose?',
    domain: SECURITY,
    right: [['Customer managed key in AWS KMS', 'You create it, set who can use it, rotate it and can disable it.']],
    wrong: [
      ['AWS owned key', 'AWS owns it and uses it for many accounts. You cannot see or control it.'],
      ['AWS managed key', 'It is in your account, but AWS creates and manages it for a service.'],
      ['AWS Secrets Manager', 'It stores passwords and API keys. It does not make encryption keys.'],
    ],
  },
  {
    q: 'A serverless app made of many microservices is slow. Which service shows where the time is spent?',
    domain: TECH,
    right: [['AWS X-Ray', 'It traces each request through all the services and shows which step is slow or fails.']],
    wrong: [
      ['AWS CloudFormation', 'It creates infrastructure. It does not trace requests.'],
      ['AWS Trusted Advisor', 'It gives advice about the account, not about requests inside an app.'],
      ['AWS Artifact', 'It is for compliance reports.'],
    ],
  },
  {
    q: 'What lets you call AWS services from code in your own programming language?',
    domain: TECH,
    right: [['AWS SDK', 'SDKs give ready libraries for languages such as Python, Java and JavaScript.']],
    wrong: [
      ['AWS CLI', 'The CLI is for commands in a terminal, not a library for a language.'],
      ['An IDE', 'An IDE is only an editor for writing code. It still needs the SDK.'],
      ['AWS Management Console', 'The console is a website that you use by hand.'],
    ],
  },
  {
    q: 'For which three services can you make a reservation to pay less?',
    domain: BILLING,
    right: [
      ['Amazon EC2', 'EC2 has Reserved Instances for 1 or 3 years.'],
      ['Amazon DynamoDB', 'DynamoDB has reserved capacity for its provisioned mode.'],
      ['Amazon RDS', 'RDS has reserved database instances for 1 or 3 years.'],
    ],
    wrong: [
      ['AWS Lambda', 'Lambda has no reservations. Compute Savings Plans can lower its price.'],
      ['Amazon S3', 'You save in S3 by choosing the right storage class, not by reserving.'],
    ],
  },
  {
    q: 'You want an alert when reservation use drops below a limit that you set. Which service can send it?',
    domain: BILLING,
    right: [['AWS Budgets', 'A reservation budget watches use or coverage and alerts you when it falls below the limit.']],
    wrong: [
      ['AWS Trusted Advisor', 'It gives cost advice, but you cannot set your own reservation limit there.'],
      ['AWS CloudTrail', 'It records API calls, not costs.'],
      ['AWS Pricing Calculator', 'It only estimates cost before you build.'],
    ],
  },
  {
    q: 'A company runs MySQL on its own servers and wants to move to a managed AWS database, with little change to the app. Which migration strategy is this?',
    domain: CONCEPTS,
    right: [['Replatform', 'You make a small improvement while moving, such as MySQL to Amazon RDS. The app design stays the same.']],
    wrong: [
      ['Rehost', 'This is "lift and shift": MySQL would run on EC2 and you would still manage it.'],
      ['Refactor', 'This means redesigning the app, which is much more work.'],
      ['Repurchase', 'This means buying a different product, usually SaaS.'],
    ],
  },
  {
    q: 'Which service studies your workload and suggests the best resource size, to cut cost and improve performance?',
    domain: TECH,
    right: [['AWS Compute Optimizer', 'It uses past metrics and machine learning to suggest better EC2, EBS, Lambda and other settings.']],
    wrong: [
      ['AWS Budgets', 'It alerts you about cost but does not suggest sizes.'],
      ['AWS Cost Explorer', 'It shows cost in charts. Its main job is not performance advice.'],
      ['AWS Systems Manager', 'It runs and patches servers.'],
    ],
  },
  {
    q: 'Which of these is encrypted even if you do not turn on any setting?',
    domain: SECURITY,
    right: [['CloudTrail log files', 'CloudTrail encrypts its log files in S3 by default.']],
    wrong: [
      ['Amazon EBS volumes', 'You choose encryption for a volume, or turn on "encrypt by default" for the Region.'],
      ['Amazon EFS file systems', 'Encryption at rest is a setting that you choose when you create the file system.'],
      ['Amazon RDS databases', 'You choose encryption when you create the database.'],
    ],
  },
  {
    q: 'A startup knows which AWS services it wants and needs an estimate of the monthly bill. What should it use?',
    domain: BILLING,
    right: [['AWS Pricing Calculator', 'You enter the services and sizes, and it gives an estimate. You do not even need an account.']],
    wrong: [
      ['AWS Budgets', 'It tracks cost for resources you already use.'],
      ['AWS Cost Explorer', 'It works from your past use, and a new startup has none.'],
      ['Cost and Usage Report', 'It lists real charges, so there is nothing to show before you start.'],
    ],
  },
  {
    q: 'Who are two typical stakeholders in the Platform perspective of the AWS CAF?',
    domain: CONCEPTS,
    right: [
      ['Chief technology officer (CTO)', 'The Platform perspective is about building the cloud platform, so technology leaders own it.'],
      ['Engineers', 'Architects and engineers build and change the platform.'],
    ],
    wrong: [
      ['Chief information officer (CIO)', 'The CIO is listed in other perspectives, such as Business and Governance.'],
      ['Chief product officer (CPO)', 'Product leaders are not typical stakeholders of this perspective.'],
      ['Chief data officer (CDO)', 'The CDO is listed in the Governance perspective.'],
    ],
  },
  {
    q: 'How can a company connect its office network to a VPC without using the public internet?',
    domain: CONCEPTS,
    right: [['AWS Direct Connect', 'It is a private, dedicated line from your site to AWS.']],
    wrong: [
      ['VPC endpoint', 'It connects a VPC to AWS services, not an office to a VPC.'],
      ['AWS Site-to-Site VPN', 'It is encrypted, but it still goes over the internet.'],
      ['Internet gateway', 'It connects a VPC to the public internet.'],
    ],
  },
  {
    q: 'You want to send 80% of the traffic to one server and 20% to another. Which Route 53 policy does this?',
    domain: TECH,
    right: [['Weighted routing', 'You give each resource a weight, and traffic is shared by those weights.']],
    wrong: [
      ['Simple routing', 'It is for one resource and has no weights.'],
      ['Latency-based routing', 'It picks the Region with the lowest delay. You do not choose the share.'],
      ['Failover routing', 'It uses the second resource only when the first one fails.'],
    ],
  },
  {
    q: 'A fault-tolerant science app on EC2 needs very fast disk I/O at the lowest cost. Which storage fits best?',
    domain: TECH,
    right: [['Instance store', 'The disk is attached to the host itself, so it is very fast, and it is included in the instance price.']],
    wrong: [
      ['Amazon EFS', 'It is a shared network file system, which is slower and has its own cost.'],
      ['Amazon S3', 'It is object storage, not a disk.'],
      ['Amazon EBS', 'It keeps data safely, but you pay extra for it. This app does not need that.'],
    ],
    note: 'Instance store data is lost when the instance stops. That is fine here because the app is fault tolerant.',
  },
  {
    q: 'A finance company must be able to audit all activity in its AWS account. Which service helps most?',
    domain: CONCEPTS,
    right: [['AWS CloudTrail', 'It records who made each API call, when and from where.']],
    wrong: [
      ['AWS Trusted Advisor', 'It gives best practice advice, not a history of actions.'],
      ['AWS Config', 'It records how resource settings changed, not every account action.'],
      ['Amazon CloudWatch', 'It watches performance with metrics, logs and alarms.'],
    ],
    note: 'Activity means CloudTrail. Configuration means Config. Performance means CloudWatch.',
  },
  {
    q: 'A company is moving to AWS and wants to react faster to customer feedback. Which two organization changes does the AWS CAF suggest?',
    domain: CONCEPTS,
    right: [
      ['Use agile methods to improve in small, quick steps', 'Short cycles let you try something, listen and change it.'],
      ['Build teams around products and value streams', 'A team that owns a product can answer its customers quickly.'],
    ],
    wrong: [
      ['Keep old infrastructure to save money', 'This does not help you react faster.'],
      ['Find new insights with the products you already have', 'This belongs to product transformation, not to changing the organization.'],
      ['Build teams with many levels of approval', 'Many approvals make a company slower.'],
    ],
  },
  {
    q: 'Which two statements about a VPC are true?',
    domain: CONCEPTS,
    right: [
      ['A security group has only allow rules', 'Everything you do not allow is blocked. You cannot write a deny rule.'],
      ['AWS manages a NAT gateway for you', 'AWS takes care of its servers, scaling and patches.'],
    ],
    wrong: [
      ['A network ACL has only allow rules', 'A network ACL can have both allow and deny rules.'],
      ['AWS manages a NAT instance for you', 'A NAT instance is an EC2 server that you manage yourself.'],
      ['A security group can have allow and deny rules', 'Only a network ACL can deny.'],
    ],
  },
  {
    q: 'A medical startup wants to read AWS documents about HIPAA compliance. Where should it look?',
    domain: SECURITY,
    right: [['AWS Artifact', 'It is the place for AWS compliance reports and agreements, including the HIPAA agreement.']],
    wrong: [
      ['AWS Systems Manager', 'It manages servers.'],
      ['AWS Trusted Advisor', 'It checks your account, but it has no compliance documents.'],
      ['AWS Secrets Manager', 'It stores passwords and keys.'],
    ],
  },
  {
    q: 'Which two services can you reach from a VPC through a gateway endpoint?',
    domain: SECURITY,
    right: [
      ['Amazon S3', 'S3 supports gateway endpoints (and interface endpoints too).'],
      ['Amazon DynamoDB', 'DynamoDB is the other service with gateway endpoints.'],
    ],
    wrong: [
      ['Amazon SNS', 'It uses an interface endpoint.'],
      ['Amazon SQS', 'It uses an interface endpoint.'],
      ['Amazon EC2', 'Its API uses an interface endpoint.'],
    ],
    note: 'Gateway endpoints exist only for S3 and DynamoDB, and they are free.',
  },
  {
    q: 'Project data is read rarely but must open at once when needed. Which S3 class costs the least for this?',
    domain: TECH,
    right: [['S3 Standard-IA', 'Storage is cheaper than Standard, and access is still immediate. You pay a fee when you read.']],
    wrong: [
      ['S3 Standard', 'It is made for data that is read often, so storage costs more.'],
      ['S3 Intelligent-Tiering', 'It is for unknown access patterns and adds a monitoring fee. Here the pattern is known.'],
      ['S3 Glacier Flexible Retrieval', 'It is cheaper, but you wait minutes or hours.'],
    ],
  },
  {
    q: 'Older support plans: which was the cheapest one with architecture advice for your own use case?',
    domain: BILLING,
    right: [['Business', 'Business gave advice in the context of your use case.']],
    wrong: [
      ['Developer', 'It gave only general advice.'],
      ['Enterprise On-Ramp', 'It gave a deeper consultative review, but at a higher price.'],
      ['Enterprise', 'It gives a deeper consultative review at the highest price.'],
    ],
    note: 'AWS ended the Developer, Business and Enterprise On-Ramp plans on 1 January 2027. Many practice questions still use these names. See the study guide.',
  },
  {
    q: 'What must be true before you can take an account out of AWS Organizations?',
    domain: CONCEPTS,
    right: [['The account can work on its own', 'It needs its own payment method, contact details and support plan before it can leave.']],
    wrong: [
      ['AWS Support must remove it for you', 'You can do it yourself. No ticket is needed.'],
      ['It must have no service control policies', 'SCPs do not stop an account from leaving. They simply no longer apply.'],
      ['You must remove it with Systems Manager', 'Systems Manager manages servers, not accounts.'],
    ],
  },
  {
    q: 'Which service automatically checks many EC2 instances for operating system vulnerabilities?',
    domain: SECURITY,
    right: [['Amazon Inspector', 'It scans EC2, container images and Lambda for known vulnerabilities.']],
    wrong: [
      ['Amazon Macie', 'It looks for personal data in S3.'],
      ['Amazon GuardDuty', 'It looks for attacks and strange behavior, not missing patches.'],
      ['AWS Shield', 'It protects against DDoS attacks.'],
    ],
  },
  {
    q: 'Which of these is a database service?',
    domain: TECH,
    right: [['Amazon Redshift', 'It is a data warehouse: a database for reports and analysis.']],
    wrong: [
      ['AWS Database Migration Service', 'It moves data between databases. It is not a database.'],
      ['AWS Storage Gateway', 'It links on-premises systems to AWS storage.'],
      ['AWS Glue', 'It prepares and moves data for analysis.'],
    ],
  },
  {
    q: 'A company wants to try ideas and release new features quickly, using AWS services when it needs them. Which cloud benefit is this?',
    domain: CONCEPTS,
    right: [['Agility', 'Resources are ready in minutes, so teams can test and release fast.']],
    wrong: [
      ['Elasticity', 'This means adding and removing resources as demand changes.'],
      ['Scalability', 'This means handling more load by growing.'],
      ['Reliability', 'This means working correctly and recovering from failure.'],
    ],
  },
  {
    q: 'Who patches the operating system under Amazon Aurora?',
    domain: TECH,
    right: [['AWS, automatically', 'Aurora is a managed service, so AWS patches the OS.']],
    wrong: [
      ['AWS Support, after you ask', 'You do not need to ask. It is part of the service.'],
      ['The customer, through SSH', 'You have no SSH access to Aurora servers.'],
      ['The customer, with Systems Manager', 'You would do this for EC2, not for Aurora.'],
    ],
  },
  {
    q: 'Each unit has its own AWS account. Some have unused Reserved Instances and others need more. What is the cheapest solution?',
    domain: SECURITY,
    right: [['Join the accounts in AWS Organizations and share the reservations', 'With one shared bill, an unused reservation in one account can cover another account.']],
    wrong: [
      ['Join the accounts with AWS Trusted Advisor', 'It gives advice and cannot group accounts.'],
      ['Join the accounts with AWS Systems Manager', 'It manages servers, not billing.'],
      ['Join the accounts with AWS Cost Explorer', 'It shows cost but cannot share reservations.'],
    ],
  },
  {
    q: 'How do EBS and EFS differ in their use of Availability Zones?',
    domain: TECH,
    right: [['EBS attaches to an instance in the same zone; EFS can be mounted from many zones', 'An EBS volume lives in one zone. EFS is a regional file system.']],
    wrong: [
      ['EBS attaches across many zones; EFS works only in one zone', 'This is the wrong way round.'],
      ['Both work only inside one zone', 'True for EBS, but standard EFS works across zones.'],
      ['Both work across many zones', 'True for EFS, but an EBS volume cannot leave its zone.'],
    ],
    note: 'To move an EBS volume to another zone, take a snapshot and create a new volume from it.',
  },
  {
    q: 'Which service shares incoming traffic between many targets?',
    domain: TECH,
    right: [['Elastic Load Balancing', 'It sends requests to healthy instances, containers or IP addresses.']],
    wrong: [
      ['AWS Elastic Beanstalk', 'It deploys apps. It can create a load balancer, but it is not one.'],
      ['Amazon OpenSearch Service', 'It is for search and log analysis.'],
      ['AWS Auto Scaling', 'It changes the number of servers. It does not share the traffic.'],
    ],
  },
  {
    q: 'A company has software licences that are tied to a physical server. Which EC2 option lets it use them on AWS?',
    domain: TECH,
    right: [['Dedicated Host', 'You get a whole physical server and can see its sockets and cores, which these licences need.']],
    wrong: [
      ['On-Demand Instance', 'It runs on shared hardware that you cannot see.'],
      ['Reserved Instance', 'It is a discount, not a physical server.'],
      ['Dedicated Instance', 'The hardware is only yours, but you cannot see or control the server itself.'],
    ],
  },
  {
    q: 'A large company wants paid experts to help it migrate to AWS and manage its apps there. Who should it ask?',
    domain: CONCEPTS,
    right: [['An AWS consulting partner', 'These are companies that design, migrate and manage AWS systems for customers.']],
    wrong: [
      ['The Concierge support team', 'It helps with billing and account questions.'],
      ['AWS Trusted Advisor', 'It is an automatic tool, not a team of people.'],
      ['An AWS technology partner', 'These partners sell software that works with AWS.'],
    ],
  },
  {
    q: 'At which network layer does AWS WAF work?',
    domain: SECURITY,
    right: [['Layer 7', 'WAF reads HTTP and HTTPS requests, which are at the application layer.']],
    wrong: [
      ['Layers 4 and 7', 'WAF does not work at layer 4.'],
      ['Layer 3', 'This is the network layer. AWS Shield helps there.'],
      ['Layer 4', 'This is the transport layer. AWS Shield helps there.'],
    ],
  },
  {
    q: 'A startup needs help moving its data and apps to AWS. Which two options fit?',
    domain: CONCEPTS,
    right: [
      ['AWS Professional Services', 'It is the AWS team of experts who help customers with projects such as migration.'],
      ['AWS Partner Network', 'Partner companies can plan and do the migration for you.'],
    ],
    wrong: [
      ['A support ticket with AWS Support', 'Support answers technical questions. It does not run a migration.'],
      ['AWS Trusted Advisor', 'It checks an account and cannot migrate anything.'],
      ['Moderators of an AWS forum', 'A forum is for questions, not for project work.'],
    ],
  },
  {
    q: 'From which S3 storage class does it take the longest to get data back?',
    domain: TECH,
    right: [['S3 Glacier Deep Archive', 'A normal retrieval takes up to 12 hours.']],
    wrong: [
      ['S3 Standard', 'Access takes milliseconds.'],
      ['S3 Intelligent-Tiering', 'Its normal tiers give access in milliseconds.'],
      ['S3 Glacier Flexible Retrieval', 'It takes from minutes to about 12 hours, and is faster than Deep Archive.'],
    ],
  },
  {
    q: 'You have a $100 credit for EC2 or S3 that ends in July, and a $50 credit for EC2 only that ends in December. Your bill is $1,000 for EC2 and $500 for S3. Which two things happen?',
    domain: BILLING,
    right: [
      ['The $100 credit is used first, on EC2, so $900 of EC2 is left', 'AWS uses the credit that ends soonest first, on the service with the highest charge.'],
      ['The $50 credit is then used on the $900 of EC2', 'It works only for EC2, so $850 of EC2 is left.'],
    ],
    wrong: [
      ['The $50 credit is used on S3', 'This credit is not valid for S3.'],
      ['The $100 credit is used on S3 first', 'EC2 has the higher charge, so it goes there.'],
      ['Only one credit can be used in a month', 'Several credits can be used on the same bill.'],
    ],
  },
  {
    q: 'Which service helps you withstand a DDoS attack?',
    domain: SECURITY,
    right: [['AWS Shield', 'It is the AWS service made for DDoS protection.']],
    wrong: [
      ['AWS KMS', 'It manages encryption keys.'],
      ['Amazon CloudWatch', 'It can show a rise in traffic but cannot stop it.'],
      ['AWS Systems Manager', 'It manages servers.'],
    ],
  },
  {
    q: 'You copy 500 GB from an EC2 instance to an S3 bucket in the same Region. What do you pay for the transfer?',
    domain: BILLING,
    right: [['Nothing', 'Data transfer between EC2 and S3 in the same Region is free.']],
    wrong: [
      ['Only the data going into S3', 'Data into S3 is free.'],
      ['Both directions', 'Neither side is charged in the same Region.'],
      ['Only the data leaving EC2', 'You pay for this only if it goes to the internet or another Region.'],
    ],
    note: 'You still pay for S3 storage and requests.',
  },
  {
    q: 'In the shared responsibility model, which two jobs does AWS do?',
    domain: SECURITY,
    right: [
      ['Run the infrastructure, OS and platform under S3', 'S3 is a managed service, so AWS runs all of this.'],
      ['Replace broken EC2 hardware', 'All physical hardware belongs to AWS.'],
    ],
    wrong: [
      ['Turn on MFA for your accounts', 'You decide this in IAM.'],
      ['Create IAM roles for EC2', 'You create your own roles.'],
      ['Write S3 bucket policies', 'You decide who can read your data.'],
    ],
  },
  {
    q: 'What is the biggest discount that Spot Instances can give compared with On-Demand?',
    domain: TECH,
    right: [['90%', 'Spot uses spare EC2 capacity, with discounts of up to 90%.']],
    wrong: [
      ['10%', 'Spot discounts can be much higher.'],
      ['50%', 'Spot can go higher than this.'],
      ['75%', 'This is near the best discount of a Reserved Instance (about 72%), not Spot.'],
    ],
  },
  {
    q: 'Older support plans: which two helped with third-party software running on AWS?',
    domain: BILLING,
    right: [
      ['Enterprise', 'It includes help with third-party software.'],
      ['Business', 'This help started with the Business plan.'],
    ],
    wrong: [
      ['Corporate', 'There was never a plan with this name.'],
      ['Developer', 'It did not include help with third-party software.'],
      ['Basic', 'It has no technical support cases.'],
    ],
    note: 'Business ended on 1 January 2027. Its replacement is Business Support+.',
  },
  {
    q: 'Which of these services is serverless?',
    domain: TECH,
    right: [['AWS Lambda', 'You upload code, AWS runs it, and you pay only while it runs.']],
    wrong: [
      ['Amazon EMR', 'It normally runs on a cluster of EC2 servers (it also has a separate serverless option).'],
      ['Amazon EC2', 'EC2 is a virtual server that you manage.'],
      ['AWS Elastic Beanstalk', 'It creates EC2 servers for your app.'],
    ],
  },
  {
    q: 'A health startup keeps data in S3 and wants to find any sensitive personal data that should not be there. Which service helps?',
    domain: TECH,
    right: [['Amazon Macie', 'It uses machine learning to find personal and sensitive data in S3.']],
    wrong: [
      ['AWS Secrets Manager', 'It stores secrets but does not search for data.'],
      ['AWS Glue', 'It prepares data for analysis.'],
      ['Amazon Polly', 'It turns text into speech.'],
    ],
  },
  {
    q: 'An RDS database runs in one Availability Zone. If that zone fails, it must continue at the same address without any manual work. What should the team do?',
    domain: CONCEPTS,
    right: [['Use RDS Multi-AZ', 'A standby in another zone takes over automatically, and the endpoint stays the same.']],
    wrong: [
      ['Create the database with Elastic Beanstalk', 'This changes how you create it, not what happens when a zone fails.'],
      ['Create the database with CloudFormation', 'A template does not add failover by itself.'],
      ['Use an RDS read replica', 'A replica is for faster reads. You must promote it by hand, and its address is different.'],
    ],
  },
  {
    q: 'Hundreds of EC2 instances must add data to the same files at the same time. Which storage fits?',
    domain: TECH,
    right: [['Amazon EFS', 'It is a shared file system that thousands of instances can use together.']],
    wrong: [
      ['Amazon EBS', 'A volume normally attaches to one instance.'],
      ['Instance store', 'It belongs to only one instance.'],
      ['Amazon S3', 'It stores whole objects. You cannot add to an existing file as you do on a disk.'],
    ],
  },
  {
    q: 'Which two services help to separate the parts of a microservices app, so that they do not call each other directly?',
    domain: TECH,
    right: [
      ['Amazon SQS', 'One part puts a message in a queue and another part takes it when ready.'],
      ['Amazon SNS', 'One part publishes a message and many parts can receive it.'],
    ],
    wrong: [
      ['AWS Lambda', 'It runs code but does not hold messages between parts.'],
      ['AWS Step Functions', 'It controls the order of steps. It is for workflows, not messages.'],
      ['Amazon EC2', 'It is a virtual server.'],
    ],
  },
  {
    q: 'A client says data must be encrypted before it is sent to S3. What should the app do?',
    domain: SECURITY,
    right: [['Use client-side encryption', 'The app encrypts the data itself, for example with the AWS Encryption SDK, and then uploads it.']],
    wrong: [
      ['Nothing, because S3 encrypts new objects by default', 'This happens after the data reaches S3, not before.'],
      ['Use SSE-S3', 'S3 encrypts the data after it arrives.'],
      ['Use SSE-KMS', 'The key is in KMS, but the data is still encrypted after it arrives.'],
    ],
  },
  {
    q: 'Which three are advantages of cloud computing?',
    domain: CONCEPTS,
    right: [
      ['Pay variable costs instead of a large cost at the start', 'You pay for what you use and do not buy hardware first.'],
      ['Gain from massive economies of scale', 'AWS buys for many customers, so prices are lower.'],
      ['Go global in minutes', 'You can deploy to Regions around the world quickly.'],
    ],
    wrong: [
      ['Spend money on your own data centers', 'The cloud lets you stop doing this.'],
      ['Plan capacity for months before you start', 'You can stop guessing and add capacity when you need it.'],
    ],
  },
  {
    q: 'You see attacks coming from IP addresses that belong to AWS. Whom should you tell?',
    domain: SECURITY,
    right: [['The AWS abuse team', 'This team handles reports of AWS resources used for attacks, spam or other bad activity.']],
    wrong: [
      ['Forum moderators', 'They only look after the forum.'],
      ['The founder of Amazon', 'This is not the way to report abuse.'],
      ['AWS Support', 'Support helps with your own account. Abuse has its own team.'],
    ],
    note: 'AWS now also calls this team Trust & Safety.',
  },
  {
    q: 'Which security service is on for every AWS customer at no extra cost?',
    domain: SECURITY,
    right: [['AWS Shield Standard', 'It protects all customers from common DDoS attacks, automatically and for free.']],
    wrong: [
      ['AWS Shield Advanced', 'It is a paid service that you subscribe to.'],
      ['AWS WAF', 'You set it up yourself and pay for rules and requests.'],
      ['AWS Secrets Manager', 'You pay for each secret.'],
    ],
  },
  {
    q: 'Which statement about scaling is WRONG?',
    domain: CONCEPTS,
    right: [['Scaling up gives fault tolerance', 'This is wrong: after scaling up you still have one server, and if it fails, everything stops.']],
    wrong: [
      ['Scaling out means adding more instances', 'This is true.'],
      ['Scaling out gives fault tolerance', 'This is true: if one server fails, the others continue.'],
      ['Scaling up means adding CPU or RAM to one server', 'This is true.'],
    ],
  },
  {
    q: 'Which two are AWS storage services?',
    domain: TECH,
    right: [
      ['Amazon EFS', 'It is shared file storage.'],
      ['Amazon S3', 'It is object storage.'],
    ],
    wrong: [
      ['Amazon EC2', 'It is compute.'],
      ['Amazon SQS', 'It is a message queue.'],
      ['Amazon SNS', 'It sends notifications.'],
    ],
  },
  {
    q: 'Which control is shared by both AWS and the customer?',
    domain: SECURITY,
    right: [['Configuration management', 'AWS configures its own devices. You configure your guest OS, databases and apps.']],
    wrong: [
      ['Looking after Availability Zones', 'Only AWS does this.'],
      ['Keeping the data of customers separate', 'Only AWS does this.'],
      ['Looking after S3 storage servers', 'Only AWS does this.'],
    ],
    note: 'The other shared controls are patch management, and awareness and training.',
  },
  {
    q: 'An EC2 instance must run for years without interruption at the lowest cost. What should you buy?',
    domain: BILLING,
    right: [['Reserved Instance', 'You commit to 1 or 3 years and get up to about 72% off. AWS does not interrupt it.']],
    wrong: [
      ['On-Demand Instance', 'It is not interrupted, but you pay the full price for years.'],
      ['Dedicated Host', 'It is the most expensive option.'],
      ['Spot Instance', 'It is cheaper, but AWS can take it back.'],
    ],
  },
  {
    q: 'A company has just moved from its data center to AWS. What is AWS now responsible for?',
    domain: CONCEPTS,
    right: [['Physical and environmental controls', 'Buildings, guards, power and cooling are fully the job of AWS.']],
    wrong: [
      ['Zone security for your data', 'You decide how your data and traffic are separated.'],
      ['Patching the guest OS', 'On EC2 you do this.'],
      ['Setting up your apps', 'You do this.'],
    ],
  },
  {
    q: 'Which two statements about the AWS global infrastructure are correct?',
    domain: TECH,
    right: [
      ['An Availability Zone has one or more data centers', 'Each zone has its own power, cooling and network.'],
      ['A Region has at least three Availability Zones', 'AWS designs each Region with three or more zones.'],
    ],
    wrong: [
      ['A Region has at least two Availability Zones', 'The minimum today is three.'],
      ['An Availability Zone always has two or more data centers', 'One is enough.'],
      ['A Region is made of edge locations', 'Edge locations are separate sites, close to users.'],
    ],
  },
  {
    q: 'Which Reserved Instance choice costs the least in total?',
    domain: BILLING,
    right: [['3 years, partial upfront', 'Of these choices, the long term and some payment in advance give the biggest discount.']],
    wrong: [
      ['3 years, no upfront', 'The discount is a little smaller when you pay nothing in advance.'],
      ['1 year, no upfront', 'It has the smallest discount.'],
      ['1 year, all upfront', 'A 1-year term saves less than a 3-year term.'],
    ],
    note: '3 years with all upfront would save even more, but it is not in this list.',
  },
  {
    q: 'What are two advantages of AWS over your own data center?',
    domain: CONCEPTS,
    right: [
      ['You replace a big first payment with pay-as-you-go', 'You do not buy servers before you start.'],
      ['You do not need to guess capacity', 'You add or remove resources when demand changes.'],
    ],
    wrong: [
      ['You get lower latency by keeping servers on-premises', 'This is not moving to the cloud.'],
      ['You are faster because servers are bought early', 'Buying early is the old way. In the cloud you get servers in minutes.'],
      ['You save money by fixing capacity before deployment', 'A fixed guess often wastes money.'],
    ],
  },
  {
    q: 'A Linux On-Demand instance with per-second billing was stopped for good after 30 seconds. How much time is charged?',
    domain: BILLING,
    right: [['60 seconds', 'Billing is per second, but the minimum is one minute.']],
    wrong: [
      ['30 seconds', 'The minimum charge is 60 seconds.'],
      ['300 seconds', 'The minimum is 60 seconds, not five minutes.'],
      ['600 seconds', 'The minimum is 60 seconds, not ten minutes.'],
    ],
  },
  {
    q: 'A company wants private connections between its VPCs and to AWS services, without the public internet. Which two services help?',
    domain: TECH,
    right: [
      ['AWS Transit Gateway', 'It is a central hub that joins many VPCs privately.'],
      ['AWS PrivateLink', 'It gives a VPC private access to AWS services.'],
    ],
    wrong: [
      ['Internet gateway', 'It connects a VPC to the public internet.'],
      ['Amazon Connect', 'It is a call center service.'],
      ['Amazon Inspector', 'It scans for vulnerabilities.'],
    ],
  },
  {
    q: 'What does a program use to sign its calls to AWS?',
    domain: SECURITY,
    right: [['Access key ID and secret access key', 'The CLI and SDKs sign each request with these keys.']],
    wrong: [
      ['A username and password', 'These are for people who sign in to the console.'],
      ['An IAM user group', 'A group gives permissions to users. It cannot sign in.'],
      ['Only an MFA device', 'MFA is a second proof. It cannot work alone.'],
    ],
    note: 'For code on AWS, such as EC2 or Lambda, use an IAM role. It gives short-lived keys automatically, which is safer.',
  },
  {
    q: 'Which cloud computing type is Amazon EC2?',
    domain: CONCEPTS,
    right: [['Infrastructure as a Service (IaaS)', 'You get a virtual server and manage the OS and apps yourself.']],
    wrong: [
      ['Network as a Service (NaaS)', 'This is not one of the three main types.'],
      ['Software as a Service (SaaS)', 'This is a finished product, such as web email.'],
      ['Platform as a Service (PaaS)', 'The OS is managed for you, as in Elastic Beanstalk.'],
    ],
  },
  {
    q: 'When a company leaves its data center for AWS, which two costs go down?',
    domain: CONCEPTS,
    right: [
      ['Data center hardware', 'AWS owns the servers and network devices.'],
      ['Physical security of the data center', 'AWS pays for guards, cameras and access control.'],
    ],
    wrong: [
      ['Salary of project managers', 'You still need them.'],
      ['Salary of developers', 'You still need them.'],
      ['Fees for SaaS apps', 'You still pay for the software you use.'],
    ],
  },
  {
    q: 'An app must listen to users and answer them with speech. Which pair of services does this?',
    domain: TECH,
    right: [['Transcribe for speech to text, then Polly for text to speech', 'Transcribe writes what it hears, and Polly reads the answer aloud.']],
    wrong: [
      ['Polly for speech to text, then Translate for speech', 'Polly only makes speech, and Translate only changes the language.'],
      ['Translate for speech to text, then Polly for speech', 'Translate does not understand speech.'],
      ['Polly for speech to text, then Transcribe for speech', 'This is the wrong way round.'],
    ],
  },
  {
    q: 'An app needs a managed NoSQL database that accepts writes in two US Regions at the same time. What fits?',
    domain: TECH,
    right: [['DynamoDB global tables', 'Each Region has a copy that you can read and write, and the copies stay in sync.']],
    wrong: [
      ['RDS for MySQL', 'It is relational, and only the main database accepts writes.'],
      ['DynamoDB Accelerator (DAX)', 'It is a cache for faster reads in one Region.'],
      ['Aurora Global Database', 'It is relational, and only the primary Region accepts writes directly.'],
    ],
  },
  {
    q: 'Which two support plans gave only the core Trusted Advisor checks?',
    domain: CONCEPTS,
    right: [
      ['Basic', 'Basic includes only the core checks.'],
      ['Developer', 'Developer also had only the core checks.'],
    ],
    wrong: [
      ['Business', 'It had all the checks.'],
      ['Enterprise On-Ramp', 'It had all the checks.'],
      ['Enterprise', 'It has all the checks.'],
    ],
    note: 'Developer, Business and Enterprise On-Ramp ended on 1 January 2027.',
  },
]
