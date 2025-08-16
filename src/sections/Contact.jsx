import TitleHeader from "../components/TitleHeader";
import ContactExperience from "../components/models/contact/ContactExperience";

const Contact = () => {
  return (
    <section id="contact" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Get in Touch – Let’s Connect"
          sub="💬 Have questions or ideas? Let’s talk! 🚀"
        />
        <div className="grid-12-cols mt-16">
          <div className="xl:col-span-5">
            <div className="flex-center card-border rounded-xl p-10">
              <div className="w-full flex flex-col gap-7 text-white text-lg">
                <div>
                  <label className="font-bold">Your Name</label>
                  <p>Vignesh Kumar D</p>
                </div>

                <div>
                  <label className="font-bold">Your Email</label>
                  <p>vigneshkumar272004@gmail.com</p>
                </div>

                <div>
                  <label className="font-bold">Phone</label>
                  <p>+91 97318 31071</p>
                </div>

                <div>
                  <label className="font-bold">LinkedIn</label>
                  <p>
                    <a
                      href="https://linkedin.com/in/vigneshk2"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 underline"
                    >
                      linkedin.com/in/vigneshk2
                    </a>
                  </p>
                </div>

                <div>
                  <label className="font-bold">GitHub</label>
                  <p>
                    <a
                      href="https://github.com/vigneshk004"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 underline"
                    >
                      github.com/vigneshk004
                    </a>
                  </p>
                </div>

                <div>
                  <label className="font-bold">Your Message</label>
                  <p>
                    Hello! I’m interested in working with forward-thinking
                    companies and startups focused on DevOps, full-stack apps,
                    and blockchain development.
                  </p>
                </div>

                <button className="cta-button group" disabled>
                  <div className="bg-circle" />
                  <p className="text">Send Message</p>
                  <div className="arrow-wrapper">
                    <img src="/images/arrow-down.svg" alt="arrow" />
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="xl:col-span-7 min-h-96">
            <div className="bg-[#cd7c2e] w-full h-full hover:cursor-grab rounded-3xl overflow-hidden">
              <ContactExperience />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
