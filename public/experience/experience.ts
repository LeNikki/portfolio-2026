export type Experience = {
  id: number;
  place: string;
  title: string;
  work: string;
};

const experience: Experience[]=[
    {
        id:1,
        place: "Blenditoro Corp. (2024-2026)",
        title: 'Software Engineer',
        work: 'I worked as a Flutter Mobile Developer for 2 years n a startup company here in Cebu, Philippines. This gave me a well-rounded experience across different tasks. I was doing the QA for the app builds as well as websites. I did both Manual and Automated QA testing.  I am responsible of delegating tasks in Asana. My job is also client-facing since we work closely with our client and have meetings every week.'
    },
    {
        id:2,
        place: "Cebu Reseller Price",
        title: 'Social Media Manager  (2017-2022)',
        work: 'It was a family business during the pandemic. I managed mostly the Facebook Page, Marketplace, and personally replied to customer queries and orders. Social media and video editing are my personal tech hobbies'
    },
    {
        id:3,
        place: "Upwork Gigs",
        title: 'Video Editor and QA Tester',
        work: 'These are short gigs I did back in college while studying and managing our social media presence.'
    },
    
]

export default experience;