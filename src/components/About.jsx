import Navbar from "./Navbar"
import Footer from "./Footer"
import { LightBand, DarkBand } from './PageBands.jsx';
import Headshot from "./Headshot";
import { SocialIcons } from "./SocialIcons";
import ContactBadge from "./ContactBadge";

export default function About(){

    return (
        <>
            <LightBand>
                <div className="row align-items-center g-4">
                {/* Left: Headshot */}
                <div className="col-12 col-md-auto text-center text-md-start">
                    <Headshot />
                </div>

                {/* Right: SocialIcons + Navbar sitting right beside Headshot */}
                <div className="col-12 col-md-auto d-flex flex-column align-items-center align-items-md-start gap-3">
                    <h1>Brian T. Gil</h1>
                    <span>We all have to start somewhere, just get started</span>
                    <SocialIcons />
                    <Navbar />
                </div>
                </div>
            </LightBand>

            <DarkBand>
                <h2>Summary</h2>

                <p>
                
                Served in the US Army performing in various logistics-management roles. Started Technology career in 2011 when trained by US Army in Network Administration.

                <br />      
                <br />      

                Completed A.S. in General Studies at Erie Community College. Studied Accounting, Mathematics, and Social Science. Graduated from Canisius University with B.S. in Computer Science and minor in Management Information Systems (MIS).

                <br />      
                <br />      

                Currently working as Cybersecurity Engineer at M&amp;T Bank while serving in the US Army Reserves as a System Administrator. 

                <br />      
                <br />            

                20 years total military service. Love traveling the world. Love running, rucking, and hiking.

                </p>

            </DarkBand>

            <LightBand>
                <h2>Skills</h2>

                <ul>
                <li>Programming/Scripting Languages
                    <ul>
                    <li><em>Javascript, Python, Powershell, Bash, SQL</em></li>
                    </ul>
                </li>

                <li>Developer Tools
                    <ul>
                    <li><em>Git, GitLab, GitHub, Artifactory, Jira, Confluence</em></li>
                    </ul>
                </li>  

                <li>Operating Systems
                    <ul>
                    <li><em>Windows, MacOS, Linux, Cisco IOS</em></li>
                    </ul>
                </li>
                <li>Information Technology</li>
                <li>Leadership</li>
                </ul>
            </LightBand>

            <DarkBand>
                <h2>Work Experience</h2>

                <ul>

                <li>
                    <h3>M&amp;T Bank</h3>
                    <h4>Cybersecurity Engineer, 2024-Present</h4>
                    <ul>
                        <li><strong>Lead Cybersecurity Engineer:</strong> Leading CyberArk Cloud implementation.</li>
                        <li><strong>Secrets Management:</strong> Developed and implemented Secrets Management integrations for GitLab, Ansible Automation Platform.</li>
                        <li><strong>Infrastructure Automation:</strong> Developed Disaster Recovery automation using Ansible Automation Platform.</li>
                        <li><strong>CyberArk/Idira Automation:</strong> Developed lifecycle management automation.</li>
                    </ul>

                    <h4>Software Engineer, 2020-2024</h4>
                        <ul>

                        <li><strong>Lead ServiceNow Developer:</strong> Coached and mentored two developers on the ServiceNow Service Catalog, fostering skill development and promoting best practices within the team.</li>

                        <li><strong>ServiceNow Development:</strong> Designed and implemented solutions for the ServiceNow Service Catalog, enhancing user experience and streamlining service requests.</li>
                                        
                        <li><strong>.NET API Development:</strong> Developed back-end applications to enhance custom REST API implementation for managing Virtual PCs, improving system integration and functionality.</li>
                        
                        <li><strong>.NET GUI Development:</strong> Created user-friendly GUI application that facilitated easier interaction with underlying systems.</li>

                        <li><strong>Developer Tool Transition:</strong> Led the transition of the team to software development and deployment tools such as Git, GitLab, and Artifactory, enhancing collaboration, version control, and deployment efficiency.</li>

                        </ul>

                        <h4>Thin Client Specialist, 2019-2020</h4>
                        <ul>

                        <li><strong>Thin Client Management:</strong> Managed HP ThinPro/Linux operating systems and HP Thin Client devices using HP Device Manager, ensuring optimal performance and reliability.</li>

                        <li><strong>Automation and Scripting:</strong> Developed and implemented scripts in Python, Bash, and PowerShell to streamline Thin Client OS deployments, enhancing efficiency and reducing manual intervention.</li>

                        <li><strong>Vendor Collaboration:</strong> Worked closely with vendors to resolve issues and implement new features, ensuring continuous improvement and functionality of systems.</li>

                        <li><strong>Virtual PC Administration:</strong> Managed VMware Virtual PCs through VMware vSphere and PowerCLI, optimizing resource allocation and system performance.</li>

                        <li><strong>Virtual Desktop Troubleshooting:</strong> Diagnosed and resolved Citrix ICA connection issues within the Virtual Desktop Infrastructure, improving user access and experience.</li>

                        </ul>
                </li>

                <li>
                    <h3>U.S. Army Reserves</h3>
                        <h4>IT Specialist, 2015-Present</h4>
                        <ul>
                        
                        <li><strong>Active Directory Management:</strong> Administered Active Directory Organizational Unit (OU) for brigade element by provisioning and managing user and computer accounts, ensuring streamlined access and security.</li>
                        
                        <li><strong>Information Assurance Compliance:</strong> Served as the brigade Information Assurance Security Officer (IASO), overseeing user compliance training for system access and maintaining adherence to security protocols.</li>
                        
                        <li><strong>System Administration/PC Technician:</strong> Managed both classified and unclassified systems by troubleshooting, resolving, and documenting network, workstation, and software issues, resulting in improved operational efficiency and user satisfaction.</li>
                        
                        <li><strong>Automation and Scripting:</strong> Collaborated with team members to develop PowerShell scripts for managing Windows deployments, facilitating lifecycle replacement of devices and enhancing deployment processes.</li>
                        
                        <li><strong>User Training:</strong> Conducted training sessions for brigade personnel on technology offerings, system migrations, and security threats, significantly enhancing organizational productivity and resilience.</li>

                        <li><strong>Data Analysis:</strong> Developed and presented reporting for superiors.</li>

                        </ul>
                </li>

                    <li>
                    <h3>Canisius University, 2018-2019</h3>
                    <h4>Admissions CRM Administrator</h4>
                    <ul>

                        <li><strong>Reporting Development:</strong> Created and optimized reports to enhance management decision-making, providing valuable insights into key metrics.</li>

                        <li><strong>User-Friendly SQL Queries:</strong> Developed SQL query snippets for non-technical users within a query-by-example platform, empowering staff to access data easily.</li>

                        <li><strong>Automated Communication:</strong> Designed and implemented automated email messaging for prospective and accepted students throughout the admissions process, improving engagement and communication.</li>

                        <li><strong>Requirement Gathering:</strong> Collaborated with business users to gather development requirements, ensuring solutions met organizational needs.</li>

                        <li><strong>User Training:</strong> Trained non-technical users on query design and implementation, fostering greater independence and technical proficiency within the team.</li>
                        
                    </ul>
                    </li>

                </ul>

            </DarkBand>

            <LightBand>
                <h2>Education</h2>

                <ul>
                    <li>Canisius University, Computer Science, 2018</li>
                    <li>Erie Community College, General Studies, 2008</li>
                </ul>    

            </LightBand>

            <DarkBand>
                <h2>Volunteer</h2>

                <ul>
                    <li>Canisius University Animal Behavior, Ecology, and Conservation, 2018-2019</li>
                    <li>US Army Tobyhanna Army Depot, 2018</li>
                    <li>Catholic Charities Immigration and Refugee Assistance Program, 2015-2017</li>
                </ul>            
            </DarkBand>


            <LightBand>
                <h2>Awards</h2>

                <ul>
                    <li>Army Commendation Medal (5th OLC), 3rd BDE/98th DIV, 2023</li>
                    <li><a href="https://www.credly.com/badges/1732f690-9bd0-4f71-83d5-63333f84603e/linked_in_profile" target="_blank">CompTIA Security+ CE</a>, 2019</li>
                    <li>Canisius University Computer Science Department Excellence in Academics Award, 2018</li>
                    <li>Canisius Earning Excellence Program (CEEP) Award, 2017</li>
                    <li>Distinguished Leadership Award, US Army NCO Academy, 2014</li>
                    <li>Humanitarian Service Medal, Hurricane Sandy Releif, 2012</li>
                </ul>

            </LightBand>

            <DarkBand>
                <h2>Contact</h2>
                {/*<p className="mb-0">Contact me</p>*/}
                <ContactBadge />
                <Footer />
            </DarkBand>
        </>
    )
}

