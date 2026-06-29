import { HoverCard, Button, Text, Group } from '@mantine/core';


function Home() {
  
  const email = String.fromCharCode(
  109,110,100,105,105,118,105,119,101,
  64,
  103,109,97,105,108,
  46,
  99,111,109
);

  return (
    <>
        <section className="hero-image flex min-h-screen bg-[#0D0D0D] " id='hero'>

                
                <div className="flex flex-col justify-center flex-1 px-50 py-20 md:px-14">

                    
                    <h3 className="flex items-center gap-3 mb-7 font-mono text-sm  text-[#77B6EA] uppercase">
                    <span className="inline-block w-6 h-px bg-[#77B6EA]"></span>
                    available for work
                    </h3>

                    
                    <h1 className="mb-6 leading-[1.1]">
                    <span className="block font-light text-5xl tracking-tight text-white/40">Hey There!</span>
                    <span className="block font-mono font-bold text-[44px] tracking-tight text-[#F0EFEA]">
                        My name is <span className="text-[#77B6EA]">Iviwe Mndi</span>
                    </span>
                    </h1>

                
                    <p className="mb-10 max-w-md text-base leading-[1.75] text-white/50">
                    Full-stack developer with a focus on clean architecture and interfaces that make use of minimalism as a design approach to create more practical solutions.
                    </p>

                    
                    <div className="flex items-center gap-5 flex-wrap">
                    <a href="#about"
                        className="px-6 py-3 bg-[#77B6EA] text-[#0D0D0D] font-mono font-bold text-sm tracking-wider rounded hover:opacity-85 transition-opacity">
                        More...
                    </a>
                    <a href="/IviweResume.pdf" target="_blank" rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-sm text-white/35 hover:text-white/80 transition-colors">
                        Read my Résumé
                    </a>
                    </div>

                </div>
        </section>


        <section className="min-h-[90vh] bg-[#242038] flex items-center justify-center py-8" id='about'>
  <div className="w-full max-w-3xl mx-auto px-16">

    <h3 className="flex items-center justify-center gap-3 mb-9 font-mono text-[#77B6EA] uppercase">
        <span className="inline-block w-6 h-px bg-[#77B6EA]"></span>
        About me
    </h3>

    <p className="mb-14 text-base leading-[1.8] text-white/50">
      I am a developer with a strong focus on creative and practical problem solving solutions. I have a passion for building clean and efficient software that not only meets the needs of users but also provides an enjoyable experience. My goal is to continuously improve my skills and stay up-to-date with the latest technologies in order to deliver high-quality solutions.
    </p>

    <p className="mb-14 text-base leading-[1.8] text-white/50">
      I enjoy working with data and creating applications that help  solve real-world problems by providing useful insights. I am always looking for new challenges and opportunities to learn and grow as a developer.
    </p>

    <p className="mb-14 text-base leading-[1.8] text-white/50">
      My development journey started with a foundation in java and developing solutions using an object oriented programming approach. Next we adopted C# to work on the commandline, SQL to manage databases, then HTML/CSS and JavaScript for web development. I have since expanded my skill set to include frontend and backend development in both the web and mobile spaces.
    </p>

    <p className="mb-7 pb-3 border-b border-white/6 font-mono text-[11px] tracking-[0.18em] uppercase text-white/25">
      education
    </p>

    <ul className="divide-y divide-white/4">

      <li className="grid grid-cols-[40px_1fr] gap-x-5 py-5 items-start">
        <div className="w-10 h-10 border border-dashed border-white/10 rounded flex items-center justify-center mt-0.5 shrink-0" > 
        <img src="/images/rosebanklogo.jpg" alt="Rosebank International Logo"></img>
        </div>
        <div>
          <p className="text-[15px] font-medium text-[#E8E7E2] leading-snug mb-0.5">
            Diploma of Information and Communication Technology in Software Development
          </p>
          <p className="text-[13.5px] text-white/35 mb-1.5">Rosebank International</p>
          <span className="font-mono text-[11px] tracking-wide text-white/20">2021 – 2025</span>
        </div>
      </li>

    </ul>


  </div>

  
</section>

        


        
<section className="min-h-[90vh] bg-[#242038] flex items-center justify-center py-20" id='tech-stack'>

        
  <div className="w-full max-w-2xl mx-auto px-8 flex flex-col items-center text-center">

    
   <h3 className="flex items-center gap-3 mb-7 font-mono  text-[#77B6EA] uppercase">
                    <span className="inline-block w-6 h-px bg-[#77B6EA]"></span>
                   Tech Stack
    </h3>
    <h2 className="text-3xl font-bold text-[#E8E7E2] mb-3">
      Technologies I Work With
    </h2>
    <p className="text-base leading-relaxed text-white/50 max-w-md mb-12">
      Here are some of the technologies I work with — hover over each one to learn more.
    </p>

    
    <div className="w-full bg-[#1c1a2e] border border-white/6 rounded-lg p-8">
      <Group justify="center" gap="sm" className="flex-wrap">

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">C#</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A powerful programming language for building modern applications. It runs on the .NET framework and is widely used for developing Windows applications, web applications, mobile apps, and games.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">HTML, CSS, JavaScript</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">The standard markup language for creating web pages, CSS for styling, and JavaScript for interactivity.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">React.JS</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A JavaScript library for building user interfaces. Allows for development in creating reusable UI components and managing the state of applications efficiently. I use it mainly in conjuction with vite</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">Python</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A powerful programming language known for its simplicity and readability. It is widely used for web development, data science, and automation. Most of my backend development work is done in Python with Django.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">Django</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A high-level Python web framework that encourages rapid development and clean, pragmatic design.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">PHP</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A server-side scripting language designed for web development. It is widely used for creating dynamic web pages, handling form data and handling database interactions.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">PostgreSQL</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A powerful open-source relational database management system.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">MS SQL Server</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A robust relational database management system developed by Microsoft.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

        <HoverCard width={280} shadow="md">
          <HoverCard.Target>
            <Button variant="outline" color="gray">Java</Button>
          </HoverCard.Target>
          <HoverCard.Dropdown>
            <Text size="sm">A general-purpose programming language that is concurrent, class-based, and object-oriented.</Text>
          </HoverCard.Dropdown>
        </HoverCard>

      </Group>
    </div>

  </div>
</section>

  <section className="min-h-[90vh] bg-[#242038] flex items-center justify-center py-20" id='contact'>
  <div className="w-full max-w-2xl mx-auto px-8 flex flex-col items-center text-center">

    {/* Label */}
    <h3 className="flex items-center gap-3 mb-7 font-mono text-[#77B6EA] uppercase">
      <span className="inline-block w-6 h-px bg-[#77B6EA]"></span>
      Contact
    </h3>

    {/* Heading */}
    <h2 className="text-3xl font-bold text-[#E8E7E2] mb-3">
      Get In Touch
    </h2>

    {/* Subtext */}
    <p className="text-base leading-relaxed text-white/50 max-w-md mb-12">
      Have a project in mind or just want to say hello? Reach out so we can keep in touch and discuss how we can collaborate to bring your ideas to life. I am always open to new opportunities and would love to hear from you!
    </p>



        {/* Submit */}

          <a href={`mailto:${email}`} className="w-60 mt-2 py-3 rounded-md bg-[#77B6EA] text-[#1c1a2e] font-mono font-bold text-sm tracking-widest uppercase hover:opacity-85 transition-opacity duration-200">
            Send An Email
          </a>
        

      </div>
  


</section>
        
    </>
  )
}
export default Home;