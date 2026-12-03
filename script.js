
// =========================================
// SABITH CLOUD ENGINEER PORTFOLIO
// JAVASCRIPT
// =========================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});


// CURRENT YEAR

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


// MOTION SETTINGS

const supportsHover = window.matchMedia(
  "(hover: hover) and (pointer: fine)"
).matches;

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;


// =========================================
// PROJECT INFORMATION
// =========================================

const projects = {

  cloudvault: {
    title: "Azure CloudVault",
    category: "AZURE CLOUD PROJECT",
    description: "A cloud-based file management application built as a practical Azure lab.",
    details: [
      "Created an Ubuntu virtual machine in Azure.",
      "Installed and configured Apache as the web server.",
      "Used PHP for application and API functionality.",
      "Connected Azure Blob Storage for file storage.",
      "Used Azure Database for MySQL Flexible Server.",
      "Practised managed identity and cloud resource integration."
    ],
    result: "Tested the application API and file upload workflow using sample files."
  },

  ha: {
    title: "Azure High Availability",
    category: "AZURE INFRASTRUCTURE",
    description: "Configured a two-VM environment to practise high availability and load balancing.",
    details: [
      "Created an Azure Availability Set.",
      "Deployed two virtual machines.",
      "Configured a public Load Balancer.",
      "Hosted a different test webpage on each VM.",
      "Used repeated curl requests to observe traffic reaching both servers.",
      "Performed a CPU stress test as part of the lab."
    ],
    result: "Observed requests reaching both VM1 and VM2 through the Load Balancer."
  },

  security: {
    title: "AWS Cloud Security",
    category: "AWS SECURITY PROJECT",
    description: "Practised basic EC2 network security using AWS security groups and the Ubuntu firewall.",
    details: [
      "Launched an Ubuntu EC2 instance.",
      "Configured a security group for SSH and HTTP access.",
      "Configured UFW firewall default policies.",
      "Allowed web traffic on port 80.",
      "Restricted SSH access to an authorised IP address.",
      "Tested that port 8080 was not accessible."
    ],
    result: "Verified the intended SSH and HTTP connectivity and tested blocked access to port 8080."
  },

  backup: {
    title: "AWS Backup & Recovery",
    category: "AWS BACKUP PROJECT",
    description: "Practised backing up an EC2 server and restoring a separate recovery instance.",
    details: [
      "Created an EC2 instance with an Apache test website.",
      "Created an AWS Backup plan.",
      "Configured a backup assignment for the EC2 resource.",
      "Checked the completed backup job and recovery points.",
      "Restored a separate EC2 instance from a recovery point.",
      "Checked the restored Apache service and HTTP response."
    ],
    result: "The restored server responded successfully to an HTTP test."
  },

  docker: {
    title: "Docker Compose PostgreSQL Lab",
    category: "CONTAINER PROJECT",
    description: "Used Docker Compose to run a database and a web-based database management tool.",
    details: [
      "Created a Docker Compose project.",
      "Configured a PostgreSQL 16 database service.",
      "Configured Adminer as a database management interface.",
      "Used environment variables for configuration.",
      "Added .env to .gitignore.",
      "Checked service status and logs.",
      "Managed project files using Git and GitHub."
    ],
    result: "Ran PostgreSQL and Adminer together through Docker Compose."
  },

  kubernetes: {
    title: "Kubernetes on Azure AKS",
    category: "KUBERNETES PROJECT",
    description: "Practised deploying and managing a containerised web application on Azure Kubernetes Service.",
    details: [
      "Worked with an Azure Kubernetes Service cluster.",
      "Created an Nginx deployment.",
      "Exposed the application using a Kubernetes Service.",
      "Configured a Horizontal Pod Autoscaler.",
      "Practised scaling the application between two and five replicas."
    ],
    result: "Created a Kubernetes web application deployment and practised automatic scaling."
  }

};


// =========================================
// TECHNOLOGY INFORMATION
// =========================================

const technologyInfo = {

  aws: {
    title: "Amazon Web Services (AWS)",
    description: "I have practised launching EC2 instances, configuring security groups, using AWS Backup and restoring an EC2 server.",
    related: "AWS Cloud Security and AWS Backup & Recovery."
  },

  azure: {
    title: "Microsoft Azure",
    description: "I have practised working with virtual machines, networking, storage, databases, Load Balancers and Azure Kubernetes Service.",
    related: "Azure CloudVault and Azure High Availability."
  },

  linux: {
    title: "Linux",
    description: "I have practised using Ubuntu commands, managing services, installing Apache, checking logs and configuring UFW.",
    related: "AWS EC2, Azure VM and Docker labs."
  },

  docker: {
    title: "Docker",
    description: "I have practised running containers and managing multiple services using Docker Compose.",
    related: "Docker Compose PostgreSQL Lab."
  },

  kubernetes: {
    title: "Kubernetes",
    description: "I have practised deployments, services and Horizontal Pod Autoscaling using Azure Kubernetes Service.",
    related: "Kubernetes on Azure AKS."
  },

  networking: {
    title: "Networking",
    description: "I have practised IP addressing, ports, SSH, HTTP, firewall rules, virtual networks and load balancing.",
    related: "Azure High Availability and AWS Cloud Security."
  },

  git: {
    title: "Git & GitHub",
    description: "I have practised version control, Git commits, repositories and managing project files on GitHub.",
    related: "Docker Compose PostgreSQL Lab."
  },

  microsoft365: {
    title: "Microsoft 365",
    description: "I have practised Microsoft 365 administration concepts, including Microsoft Entra ID, groups and basic Intune policy configuration.",
    related: "Microsoft 365 and identity administration lab."
  },

  postgresql: {
    title: "PostgreSQL",
    description: "I have practised running PostgreSQL 16 as a database service in a Docker Compose environment.",
    related: "Docker Compose PostgreSQL Lab."
  },

  mysql: {
    title: "MySQL",
    description: "I have practised connecting an application to Azure Database for MySQL Flexible Server.",
    related: "Azure CloudVault."
  },

  terraform: {
    title: "Terraform",
    description: "Terraform is part of the infrastructure-as-code technologies I am interested in learning further.",
    related: "Currently developing my knowledge."
  },

  windows: {
    title: "Windows",
    description: "I use Windows and PowerShell for command-line tasks, connectivity testing and cloud lab administration.",
    related: "AWS and Azure lab testing."
  }

};


// =========================================
// POPUP DIALOG
// =========================================

const projectDialog = document.getElementById("projectDialog");
const dialogContent = document.getElementById("dialogContent");
const dialogClose = document.getElementById("dialogClose");

function openDialog(title, category, description, details, result) {

  dialogContent.innerHTML = `
    <p class="dialog-label">${category}</p>
    <h2>${title}</h2>
    <p>${description}</p>

    <h3>What I practised</h3>
    <ul>
      ${details.map(item => `<li>${item}</li>`).join("")}
    </ul>

    <h3>Result</h3>
    <p>${result}</p>
  `;

  projectDialog.showModal();
}


// PROJECT BUTTONS

document.querySelectorAll(".project-open").forEach(button => {

  button.addEventListener("click", () => {

    const project = projects[button.dataset.project];

    if (project) {
      openDialog(
        project.title,
        project.category,
        project.description,
        project.details,
        project.result
      );
    }

  });

});


// TECHNOLOGY BUTTONS

document.querySelectorAll(".tech-item").forEach(button => {

  button.addEventListener("click", () => {

    const info = technologyInfo[button.dataset.tech];

    if (info) {
      openDialog(
        info.title,
        "TECHNOLOGY",
        info.description,
        [info.related],
        "I am continuing to improve my practical knowledge through cloud labs and projects."
      );
    }

  });

});


// CLOSE DIALOG

dialogClose.addEventListener("click", () => {
  projectDialog.close();
});

projectDialog.addEventListener("click", event => {
  if (event.target === projectDialog) {
    projectDialog.close();
  }
});


// =========================================
// PROJECT CARD 3D MOUSE EFFECT
// =========================================

const projectCards = document.querySelectorAll(".project-card");

if (supportsHover && !reducedMotion) {

  projectCards.forEach(card => {

    card.addEventListener("pointermove", event => {

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 5;
      const rotateX = ((centerY - y) / centerY) * 5;

      card.style.setProperty("--mouse-x", `${x / rect.width * 100}%`);
      card.style.setProperty("--mouse-y", `${y / rect.height * 100}%`);

      card.style.transform = `
        perspective(1000px)
        rotateX(${rotateX}deg)
        rotateY(${rotateY}deg)
        scale3d(1.025, 1.025, 1.025)
      `;

    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
      card.style.setProperty("--mouse-x", "50%");
      card.style.setProperty("--mouse-y", "50%");
    });

  });

}


// =========================================
// HERO 3D MOUSE EFFECT
// =========================================

const heroVisual = document.getElementById("heroVisual");

if (heroVisual && supportsHover && !reducedMotion) {

  heroVisual.addEventListener("pointermove", event => {

    const rect = heroVisual.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    const rotateY = (x - 0.5) * 14;
    const rotateX = (0.5 - y) * 14;

    heroVisual.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
    `;

  });

  heroVisual.addEventListener("pointerleave", () => {
    heroVisual.style.transform = "";
  });

}


// =========================================
// RANDOM START POSITIONS AND ORBIT EFFECT
// =========================================

const orbitIcons = document.querySelectorAll(".orbit-icon-face");

if (supportsHover && !reducedMotion) {

  orbitIcons.forEach(icon => {

    icon.addEventListener("pointerenter", () => {
      icon.style.transform = "scale(1.3)";
      icon.style.filter = "brightness(1.5)";
    });

    icon.addEventListener("pointerleave", () => {
      icon.style.transform = "";
      icon.style.filter = "";
    });

  });

}


// =========================================
// SCROLL REVEAL
// =========================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

} else {

  revealElements.forEach(element => {
    element.classList.add("visible");
  });

}
