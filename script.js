// 👋 Ok, so this is my Job Tracker using classes
// I created a Job class for each job application
class Job {
    constructor(company, role, status, date) {
        this.company = company; // the company name
        this.role = role;       // role I'm applying for
        this.status = status;   // current status of application
        this.date = date;       // application date
    }
}

// This class manages all the jobs, stores in LocalStorage, and renders on page
class JobTracker {
    constructor() {
        // grab previous jobs from LocalStorage or start empty
        this.jobs = JSON.parse(localStorage.getItem('jobs')) || [];
    }

    // add a new job
    addJob(job) {
        this.jobs.push(job);
        this.save();    // save all jobs to LocalStorage
        this.render();  // update UI
    }

    // delete a job by its index
    deleteJob(index) {
        this.jobs.splice(index, 1); 
        this.save();
        this.render();
    }

    // update the status of a job
    updateStatus(index, newStatus) {
        this.jobs[index].status = newStatus;
        this.save();
        this.render();
    }

    // save jobs to LocalStorage
    save() {
        localStorage.setItem('jobs', JSON.stringify(this.jobs));
    }

    // show all jobs on the page
    render() {
        const container = document.getElementById('applications');
        container.innerHTML = ''; // clear everything first

        this.jobs.forEach((job, index) => {
            const card = document.createElement('div');
            card.classList.add('job-card');

            // change color depending on status
            let statusColor = '';
            switch(job.status) {
                case 'Applied':
                    statusColor = '#6b4f34'; // brown
                    break;
                case 'Interview':
                    statusColor = '#3498db'; // blue
                    break;
                case 'Technical Test':
                    statusColor = '#f1c40f'; // yellow
                    break;
                case 'Offer':
                    statusColor = '#2ecc71'; // green
                    break;
                case 'Rejected':
                    statusColor = '#e74c3c'; // red
                    break;
                default:
                    statusColor = '#333';
            }

            card.innerHTML = `
                <div>
                    <strong>${job.company}</strong> - ${job.role} <br>
                    Status: <span style="color:${statusColor}; font-weight:bold">${job.status}</span> | Date: ${job.date}
                </div>
                <div>
                    <select onchange="tracker.updateStatus(${index}, this.value)">
                        <option value="Applied" ${job.status==='Applied'?'selected':''}>Applied</option>
                        <option value="Interview" ${job.status==='Interview'?'selected':''}>Interview</option>
                        <option value="Technical Test" ${job.status==='Technical Test'?'selected':''}>Technical Test</option>
                        <option value="Offer" ${job.status==='Offer'?'selected':''}>Offer</option>
                        <option value="Rejected" ${job.status==='Rejected'?'selected':''}>Rejected</option>
                    </select>
                    <button onclick="tracker.deleteJob(${index})">Delete</button>
                </div>
            `;
            container.appendChild(card);
        });
    }
}

// 🔹 Initialize the tracker
const tracker = new JobTracker();
tracker.render();

// 🔹 Handle form submission to add a new job
document.getElementById('job-form').addEventListener('submit', function(e) {
    e.preventDefault(); // stop page from reloading

    // grab values from the form
    const company = document.getElementById('company').value;
    const role = document.getElementById('role').value;
    const status = document.getElementById('status').value;
    const date = document.getElementById('date').value;

    // create a new Job object
    const job = new Job(company, role, status, date);

    tracker.addJob(job); // add it to tracker

    this.reset(); // clear form for next entry
});
