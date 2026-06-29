
function Footer() {

  return (
    <footer className="bg-white text-black text-center flex flex-col items-center justify-center py-2 p-5 gap-4">
      <div>
        <p><strong>&copy; 2024 Iviwe Mndi Dev.</strong></p>
        <p>All rights reserved.</p>
      </div>

      <div>
        <h5>Follow me on social media</h5>
        <div className="flex gap-5 mt-2 align-center justify-center">
          <a href="https://www.linkedin.com/in/iviwe-dev-0b1b4b1a2/" target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-linkedin"></i>
            LinkedIn
          </a>
          <a href="https://github.com/iviwe-dev" target="_blank" rel="noopener noreferrer">
            <i class="fa-brands fa-github"></i>
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
export default Footer;