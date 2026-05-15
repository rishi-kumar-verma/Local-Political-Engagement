# App Requirement Document (ARD)

## **Project Name:** Local Political Engagement Application

---

## **Introduction**
The Local Political Engagement Application is a platform designed to connect citizens, observers, and politicians to address real-world social issues. The application allows users to highlight local problems, vote on critical issues, and track the progress of projects undertaken by politicians. It aims to foster transparency, accountability, and collaboration between the public and political leaders.

The application will feature a **rich UI**, **multi-language support**, and **accessibility** to ensure ease of use for all users, including those with limited education.

---

## **Goals**
1. Empower citizens to raise and prioritize local issues.
2. Provide a transparent platform for politicians to showcase their work.
3. Enable observers to validate and publish critical social concerns.
4. Facilitate informed decision-making during elections by providing politician profiles and ratings.

---

## **Target Audience**
- **Citizens:** General public who can vote, rate, and review projects.
- **Observers:** Trusted individuals responsible for identifying and posting local issues.
- **Politicians:** Local leaders and their hierarchy, including young leaders and senior leaders.
- **Administrators:** System admins to manage and oversee the platform.

---

## **User Roles and Responsibilities**

### **1. Observer**
- Collect and post social issues in their allocated ward/area.
- Posts include images, videos, and text descriptions.
- Work from **1st to 10th of every month** to collect at least 10 posts.
- Communicate with the admin and publish posts between **10th and 12th** of the month.
- Earn points based on the number of votes on their posts.
- Incentives are provided based on points.

### **2. Citizen**
- View and vote on posts in their ward/area.
- Rate and review completed projects.
- File complaints against politicians, which are sent to their leader and admin.
- View politician profiles, ratings, and project history.

### **3. Politician**
- View public concerns and select projects to work on.
- Work on projects independently or as part of a hierarchy.
- Receive ratings based on project completion and public reviews.
- Hierarchy:
  - **Young Leaders/Volunteers:** Lower-level politicians.
  - **Senior Leaders:** Higher-level politicians who oversee young leaders.
  - Ratings of young leaders affect the ratings of their senior leaders.

### **4. Admin**
- Approve politician registrations and manage the hierarchy.
- Validate complaints filed against politicians.
- Oversee observer posts and ensure transparency.

---

## **User Stories**

### **Observer**
- As an observer, I want to collect and post social issues so that they can be prioritized by public votes.
- As an observer, I want to earn points based on post votes so that I can receive incentives.

### **Citizen**
- As a citizen, I want to vote on posts in my ward so that critical issues are prioritized.
- As a citizen, I want to rate and review completed projects so that I can hold politicians accountable.

### **Politician**
- As a politician, I want to view public concerns so that I can select projects to work on.
- As a politician, I want my ratings to reflect my work so that I can build trust with the public.

### **Admin**
- As an admin, I want to approve politician registrations so that only verified users can access the platform.
- As an admin, I want to validate complaints so that the platform remains fair and transparent.

---

## **App Functionality**

### **Observer Workflow**
- Login via mobile or web.
- Collect and save posts offline; sync with the server when online.
- Publish posts after admin communication.
- Earn points based on post votes.

### **Citizen Workflow**
- Login using Aadhaar API for verification.
- View posts in their ward/area.
- Vote on posts and rate completed projects.
- File complaints against politicians.

### **Politician Workflow**
- Register and select a political party.
- Work on projects and update progress.
- View ratings and reviews on completed projects.
- Approve or validate complaints against subordinates.

### **Admin Workflow**
- Manage user roles and permissions.
- Approve politician registrations.
- Validate complaints and oversee observer posts.

---

## **Wireframes**

### **1. Home Screen**
```plaintext
-------------------------------------------------
|  [Logo]  Local Political Engagement App       |
-------------------------------------------------
|  [Search Bar]                                 |
-------------------------------------------------
|  [New Posts]                                  |
|  - Post Title 1 (Votes: 120)                 |
|  - Post Title 2 (Votes: 85)                  |
-------------------------------------------------
|  [Menu: Home | Profile | Notifications]      |
-------------------------------------------------
```
### **2. Post Details Screen**
```plaintext
-------------------------------------------------
|  Post Title                                   |
|  [Image/Video]                               |
|  Description:                                 |
|  "Details about the social issue..."         |
-------------------------------------------------
|  [Vote Button]  [Comments Section]           |
-------------------------------------------------
```
### **3. Politician Profile Screen**
```plaintext
-------------------------------------------------
|  Politician Name                              |
|  [Profile Picture]                            |
|  Rating: ★★★★☆ (4.5)                         |
-------------------------------------------------
|  Completed Projects:                         |
|  - Project 1 (Votes: 200)                    |
|  - Project 2 (Votes: 150)                    |
-------------------------------------------------
```

## **Technology Stack**
Backend: Node.js
Frontend: Angular Framework
Mobile App: Ionic + Angular
Database: MongoDB
Cache: Redis

## **Web Panels**
Observer Panel
Admin Panel
Voter/Citizen + Politician Panel
Leader Panel

### **Multi-Language Support**
Hindi
Hinglish
English

### **Login Workflow**
Aadhaar API for user verification.
Prefill user information during registration.
Role selection: Citizen or Politician.
Politician registration requires admin approval.

## **Database Design**

### **Users Table**

Column Name	Data Type	Description
user_id	INT	Primary key, unique user ID
name	VARCHAR(255)	User's full name
email	VARCHAR(255)	User's email address
role	ENUM	Role: Observer, Citizen, Politician
ward_number	INT	Ward/Area number (if applicable)
created_at	TIMESTAMP	Account creation timestamp


### **Posts Table**
Column Name	Data Type	Description
post_id	INT	Primary key, unique post ID
observer_id	INT	Foreign key, linked to Users table
ward_number	INT	Ward/Area number
title	VARCHAR(255)	Title of the post
description	TEXT	Description of the issue
media	TEXT	Links to images/videos
created_at	TIMESTAMP	Post creation timestamp


### **Votes Table**
Column Name	Data Type	Description
vote_id	INT	Primary key, unique vote ID
post_id	INT	Foreign key, linked to Posts table
voter_id	INT	Foreign key, linked to Users table
created_at	TIMESTAMP	Vote timestamp

## **Conclusion**
The Local Political Engagement Application is designed to bridge the gap between citizens and politicians, ensuring transparency and accountability. By leveraging technology, the platform empowers users to address critical social issues and make informed decisions during elections.