import { useEffect, useState } from "react";
import JobCard from './JobCard';

export default function JobList() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [filterType, setFilterType] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // JSON -> It is commonly used for transmitting data in web applications (e.g., sending some data from the server to the client, so it can be displayed on a web page, or vice versa).

  // We think any JS object is JSON.
  // But JSON is always a string that follows these strict rules.

  // Fetch jobs from API
  async function fetchJob() {
    const getUrl = "https://mocki.io/v1/4704b746-3908-4e0f-845b-08be74a8be0e";
    // We use new Request() when we need more control, reusability, or clarity in building our HTTP request before sending it with fetch().
    const req = new Request(getUrl);

    // fetch() is used to make network requests
    const res = await fetch(req)
    // .json() -> parse into js object
    var data = await res.json()
    setJobs(data.jobs);
    setFilteredJobs(data.jobs);
  };

  // React renders components → then runs effects.
  // After you paint the UI, go fetch jobs from the server.
  useEffect(() => {
    fetchJob();
  }, []);

  // React calls it automatically whenever one of the dependencies in the array ([filterType, sortOrder, jobs]) changes.
  useEffect(() => {
    let tempJobs = [...jobs];

    if (filterType) {
      tempJobs = tempJobs.filter((job) => job.type === filterType);
    }

    tempJobs.sort((a, b) => {
      const result = sortOrder == 'asc'
            ? a.title.localeCompare(b.title)
            : b.title.localeCompare(a.title);

        return result;
    });

    setFilteredJobs(tempJobs);
  }, [filterType, sortOrder, jobs]);

  return (
    <div style={{ maxWidth: "800px", margin: "0 auto", padding: "20px" }}>
      <h1>Job Listings</h1>

      {/* Filters */}
      <div style={{ marginBottom: "16px" }}>
        <label>
          Filter by Type:{" "}
          {/* when we try to log e.target return -> <select> DOM element. */}
          {/* React re-renders → dependency filterType changed → useEffect runs automatically. */}
          <select value={filterType} onChange={(e) => setFilterType(e.target.value)}>
            <option value="">All</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
          </select>
        </label>

        <label style={{ marginLeft: "16px" }}>
          Sort by Title:{" "}
          <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>

      {/* Job Cards */}
      {filteredJobs.length > 0 ? (
        filteredJobs.map((job) => <JobCard key={job.id} job={job} />)
      ) : (
        <p>No jobs found.</p>
      )}
    </div>
  );
}


// rawJson and isRawJson are not built into JavaScript.
// They usually come from frameworks (like Prisma) or custom utility functions.

// Purpose:
// rawJson(obj) → mark or convert something as JSON.
// isRawJson(val) → check if a value is JSON.


// Use .json() after fetch responses.
// Use JSON.parse() when you already have a JSON string.