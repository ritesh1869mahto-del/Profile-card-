const users = [
  {
    fullName: "Nancy Human",
    image: "https://images.unsplash.com/photo-1791391279973-1e01d4159550?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    profession: "Frontend Developer",
    description: "Passionate frontend developer who loves creating beautiful and responsive websites.",
    tags: ["HTML", "CSS", "JavaScript"]
  },
  {
    fullName: "Sophia Williams",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400",
    profession: "UI/UX Designer",
    description: "Creative designer focused on building user-friendly and modern digital experiences.",
    tags: ["Figma", "UI Design", "UX Research"]
  },
  {
    fullName: "Michael Anderson",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400",
    profession: "Backend Developer",
    description: "Backend developer interested in building scalable applications and APIs.",
    tags: ["Node.js", "MongoDB", "Express"]
  },
  {
    fullName: "Emma Johnson",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400",
    profession: "Digital Marketer",
    description: "Digital marketer who enjoys helping brands grow through creative strategies.",
    tags: ["SEO", "Marketing", "Social Media"]
  },
  {
    fullName: "David Miller",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    profession: "Software Engineer",
    description: "Software engineer passionate about solving problems and developing useful applications.",
    tags: ["Java", "Python", "DSA"]
  }
];


let sum = ""
users.forEach(function(elem){
    sum = sum + `<div class="card">
        <img src="${elem.image}" alt="">
        <h2>${elem.fullName}</h2>
        <h3>${elem.profession}</h3>
        <p>${elem.description}</p>
    </div>`    
})

let main = document.querySelector("main")
main.innerHTML = sum