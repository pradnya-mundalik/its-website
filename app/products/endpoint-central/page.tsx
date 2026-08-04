"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ShieldCheck,
  Package,
  Laptop,
  MonitorSmartphone,
  Usb,
  BarChart3,
  Monitor,
  Apple,
  Globe,
} from "lucide-react";

import styles from "./EndpointCentral.module.css";
import { useModal } from "@/context/ModalContext";


export default function EndpointCentralPage() {

  const { openBookDemo, openQuote } = useModal();

  const [openFaq, setOpenFaq] = useState<number | null>(null);



  const platforms = [
    {
      name:"Windows",
      icon:<Monitor size={36}/>
    },
    {
      name:"macOS",
      icon:<Apple size={36}/>
    },
    {
      name:"Linux",
      icon:<Laptop size={36}/>
    },
    {
      name:"Android",
      icon:<MonitorSmartphone size={36}/>
    },
    {
      name:"iOS",
      icon:<Apple size={36}/>
    },
    {
      name:"ChromeOS",
      icon:<Globe size={36}/>
    }
  ];



  const faqs = [
    {
      q:"Which platforms does Endpoint Central support?",
      a:"Endpoint Central supports Windows, macOS, Linux, Android, iOS and ChromeOS endpoints."
    },
    {
      q:"Can Endpoint Central manage remote devices?",
      a:"Yes. IT teams can securely manage remote and hybrid workforce devices from one centralized console."
    },
    {
      q:"Does it support automated patch management?",
      a:"Yes. Endpoint Central automatically discovers, tests and deploys patches."
    },
    {
      q:"Can I generate compliance reports?",
      a:"Yes. You can create detailed reports for endpoint health, security and compliance."
    }
  ];



  return (
    <>


      {/* HERO */}

      <section className={styles.hero}>

        <div className={styles.container}>


          <div className={styles.left}>


            <span className={styles.badge}>
              Unified Endpoint Management
            </span>


            <h1>
              ManageEngine Endpoint Central
            </h1>


            <p>
              Manage, secure and monitor all your endpoints from a single
              console. Automate patch management, software deployment,
              remote troubleshooting and endpoint security across Windows,
              macOS, Linux and mobile devices.
            </p>



            <div className={styles.buttons}>

              <button onClick={openBookDemo}>
                Book Demo
              </button>


              <button
                className={styles.secondary}
                onClick={openQuote}
              >
                Request Quote
              </button>

            </div>


          </div>




          <div className={styles.right}>

            <Image
              src="/images/products/endpoint-central-icon.png"
              alt="Endpoint Central"
              width={650}
              height={500}
              priority
            />

          </div>



        </div>

      </section>






      {/* FEATURES */}


      <section className={styles.features}>


        <h2>
          Key Capabilities
        </h2>



        <div className={styles.grid}>


          <div className={styles.card}>
            <ShieldCheck size={36}/>
            <h3>Patch Management</h3>
            <p>
              Automatically discover, test and deploy security patches
              across endpoints.
            </p>
          </div>



          <div className={styles.card}>
            <Package size={36}/>
            <h3>Software Deployment</h3>
            <p>
              Deploy, update and uninstall applications remotely.
            </p>
          </div>



          <div className={styles.card}>
            <Laptop size={36}/>
            <h3>Asset Management</h3>
            <p>
              Track hardware, software and inventory information.
            </p>
          </div>



          <div className={styles.card}>
            <MonitorSmartphone size={36}/>
            <h3>Remote Troubleshooting</h3>
            <p>
              Resolve endpoint issues without physical access.
            </p>
          </div>



          <div className={styles.card}>
            <Usb size={36}/>
            <h3>Device Control</h3>
            <p>
              Control USB devices and removable media.
            </p>
          </div>



          <div className={styles.card}>
            <BarChart3 size={36}/>
            <h3>Compliance Reports</h3>
            <p>
              Generate security and endpoint health reports.
            </p>
          </div>


        </div>


      </section>






      {/* BENEFITS */}


      <section className={styles.benefits}>


        <div className={styles.benefitsLeft}>


          <span className={styles.sectionTag}>
            WHY ENDPOINT CENTRAL
          </span>


          <h2>
            Simplify endpoint management while improving security and productivity.
          </h2>


          <p>
            Endpoint Central provides a unified platform for endpoint
            management, helping IT teams automate administration,
            improve compliance and secure devices.
          </p>


        </div>




        <div className={styles.benefitsGrid}>


          <div className={styles.benefitCard}>
            <h3>Reduce Manual Work</h3>
            <p>
              Automate repetitive IT operations.
            </p>
          </div>


          <div className={styles.benefitCard}>
            <h3>Improve Security</h3>
            <p>
              Protect endpoints with automated policies.
            </p>
          </div>


          <div className={styles.benefitCard}>
            <h3>Support Hybrid Workforce</h3>
            <p>
              Manage remote and office devices.
            </p>
          </div>


          <div className={styles.benefitCard}>
            <h3>Complete Visibility</h3>
            <p>
              Monitor endpoint health and compliance.
            </p>
          </div>


        </div>


      </section>







      {/* SUPPORTED PLATFORMS */}


      <section className={styles.platforms}>


        <h2>
          Supported Platforms
        </h2>


        <p>
          Manage every endpoint across your organization.
        </p>



        <div className={styles.platformGrid}>


          {
            platforms.map(platform => (

              <div
                className={styles.platformCard}
                key={platform.name}
              >

                {platform.icon}

                <h3>
                  {platform.name}
                </h3>

              </div>

            ))
          }


        </div>


      </section>







      {/* STATISTICS */}


      <section className={styles.stats}>


        <div>
          <h2>50K+</h2>
          <p>Devices Managed</p>
        </div>


        <div>
          <h2>99.9%</h2>
          <p>Platform Reliability</p>
        </div>


        <div>
          <h2>70%</h2>
          <p>Faster Deployment</p>
        </div>


        <div>
          <h2>24/7</h2>
          <p>Monitoring</p>
        </div>


      </section>







      {/* FAQ */}


      <section className={styles.faq}>


        <h2>
          Frequently Asked Questions
        </h2>



        <div className={styles.faqWrapper}>


          {
            faqs.map((item,index)=>(

              <div
                className={styles.faqItem}
                key={index}
              >


                <button
                  onClick={() =>
                    setOpenFaq(
                      openFaq === index ? null : index
                    )
                  }
                >

                  {item.q}


                  <span>
                    {
                      openFaq === index ? "-" : "+"
                    }
                  </span>


                </button>



                {
                  openFaq === index &&
                  <p>
                    {item.a}
                  </p>
                }


              </div>

            ))
          }


        </div>


      </section>








      {/* RELATED PRODUCTS */}


      <section className={styles.related}>


        <h2>
          Related Products
        </h2>



        <div className={styles.relatedGrid}>


          {
            [
              "Mobile Device Manager Plus",
              "Patch Manager Plus",
              "Remote Access Plus",
              "Asset Explorer"
            ].map(product=>(


              <div
                className={styles.relatedCard}
                key={product}
              >

                <h3>
                  {product}
                </h3>


                <p>
                  Explore additional IT management solutions.
                </p>


              </div>


            ))
          }


        </div>


      </section>








      {/* FINAL CTA */}


      <section className={styles.finalCTA}>


        <h2>
          Ready to simplify endpoint management?
        </h2>


        <p>
          Secure, manage and monitor every device from one powerful platform.
        </p>



        <button onClick={openBookDemo}>
          Book Demo
        </button>


        <button
          className={styles.secondary}
          onClick={openQuote}
        >
          Request Quote
        </button>



      </section>



    </>
  );
}