export default function JobCard({ job }) {
    console.log("job", job);
    
  return (
    <div style={{ border: "1px solid #ccc", padding: "16px", margin: "8px 0", borderRadius: "8px" }}>
      <h3>{job.title}</h3>
      <p><strong>Company:</strong> {job.company.name}</p>
      <p><strong>Company Description:</strong> {job.company.description}</p>
      <p><strong>Contact Email:</strong> {job.company.contactEmail}</p>
      <p><strong>Contact Phone:</strong> {job.company.contactPhone}</p>
      <p><strong>Job Description:</strong> {job.description}</p>
      <p><strong>Location:</strong> {job.location}</p>
      <p><strong>Salary:</strong> {job.salary}</p>
      <p><strong>Type:</strong> {job.type}</p>
    </div>
  );
}