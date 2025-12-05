import React from 'react'
import Card from './components/Card'

const App = (props) => {

 const jobs = [
  {
    
    company: "Meta",
    brandColor: "#4285F4",
    logo: "https://img.freepik.com/premium-vector/meta-company-logo_265339-667.jpg",
    jobType: "Product Based",
    jobRole: "Project Manager - Launch",
    salary: "15K",
    workType: "Work From Anywhere",
    timeZone: "EST Only",
    weeklyHours: "40 hrs/week",
    tags: ["Community Strategy", "Discord", "Web3"]
  },
  {
    
    company: "Google",
    brandColor: "#c10f80ff",
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzf-mFSVPG0NB4zca3DW3zh0EEgYKyyjrmNg&s",
    jobType: "Product Based",
    jobRole: "Frontend Developer",
    salary: "18K",
    workType: "Hybrid",
    timeZone: "PST Only",
    weeklyHours: "45 hrs/week",
    tags: ["React", "UI/UX", "JavaScript"]
  },
  {
    
    company: "Microsoft",
    brandColor: "#abad16ff",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    jobType: "Software",
    jobRole: "Cloud Engineer",
    salary: "20K",
    workType: "On Site",
    timeZone: "CST",
    weeklyHours: "40 hrs/week",
    tags: ["Azure", "DevOps", "Cloud Security"]
  },
  {
  
    company: "Amazon",
    brandColor: "#FF9900",
    logo: "https://static.vecteezy.com/system/resources/previews/014/018/561/non_2x/amazon-logo-on-transparent-background-free-vector.jpg",
    jobType: "E-commerce",
    jobRole: "Backend Developer",
    salary: "16K",
    workType: "Work From Home",
    timeZone: "EST",
    weeklyHours: "40 hrs/week",
    tags: ["Node.js", "AWS", "API"]
  },
  {
   
    company: "Netflix",
    brandColor: "#E50914",
    logo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
    jobType: "Media Tech",
    jobRole: "Data Analyst",
    salary: "17K",
    workType: "Anywhere",
    timeZone: "PST",
    weeklyHours: "38 hrs/week",
    tags: ["Python", "Analytics", "SQL"]
  },
  {
    
    company: "Adobe",
    brandColor: "#1befa2ff",
    logo: "https://cdn.dribbble.com/userupload/43277672/file/original-809c3866a1a6be8828ee8f9949733698.jpg?resize=400x0",
    jobType: "Design Software",
    jobRole: "UI Designer",
    salary: "14K",
    workType: "Hybrid",
    timeZone: "EST",
    weeklyHours: "40 hrs/week",
    tags: ["Figma", "Prototype", "Branding"]
  },
  
  {
   
    company: "Apple",
    brandColor: "#0e768aff",
    logo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    jobType: "Product Based",
    jobRole: "iOS Developer",
    salary: "22K",
    workType: "Hybrid",
    timeZone: "PST",
    weeklyHours: "40 hrs/week",
    tags: ["Swift", "Mobile Dev", "UX"]
  },
  {
 
    company: "Spotify",
    brandColor: "#1DB954",
    logo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    jobType: "Music Streaming",
    jobRole: "Full Stack Engineer",
    salary: "19K",
    workType: "Anywhere",
    timeZone: "Remote",
    weeklyHours: "40 hrs/week",
    tags: ["React", "Node.js", "Microservices"]
  }
  
];

console.log(jobs);


  return (
    <div  className='parent'>
      {jobs.map(function(elem , idx){
        return < Card companyName={elem.company} color={elem.brandColor} companyLogo={elem.logo}  type={elem.jobType} role={elem.jobRole} pay={elem.salary} working={elem.workType} zone={elem.timeZone} hours={elem.weeklyHours} tag={elem.tags}   />
      })}

    </div>
  )
}

export default App
 