# DevOps Final Project — Automated HTTPS Static Site Deployment (`tung.com`)

A static web application (`frontend/`) deployed over HTTPS using **Nginx** and a **self-signed TLS certificate** on an **Ubuntu Linux virtual machine in VMware**, with automated **CI/CD** powered by **GitHub Actions** and a **self-hosted runner**.

---

## Repository Structure

```text
DevOps-Final-Project/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── .nginx_config/
│   └── tung.com.conf
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
└── README.md
