import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      issues: [],
      loading: true,
      title: "",
      description: "",
      status: "open",
    };
  }

  componentDidMount() {
    setTimeout(() => {
      const data = [
        {
          id: 1,
          title: "Login problem",
          description: "unable to login",
          status: "open",
          priority: "High",
        },
        {
          id: 2,
          title: "page not loading",
          description: "page is not loading",
          status: "pending",
          priority: "medium",
        },
        {
          id: 3,
          title: "database error",
          description: "Database connection failed",
          status: "closed",
          priority: "Low",
        },
      ];

      this.setState({
        issues: data,
        loading: false,
      });
    }, 2000);
  }

  addIssue = (e) => {
    e.preventDefault();
    if (this.state.title === "" || this.state.description === "") {
      alert("please fill all fields");
      return;
    }

    const newIssue = {
      id: this.state.issues.length + 1,
      title: this.state.title,
      description: this.state.description,
      status: this.state.status,
      priority: "medium",
    };

    this.setState({
      issues: [...this.state.issues, newIssue],
      title: "",
      description: "",
      status: "open",
    });
  };

  render() {
    return (
      <div className="App">
        <h2>Issue Tracker System</h2>
        <p>Name: Rachana S | USN: 1BI25CS419</p>

        <div className="form-box">
          <h3>Add New Issue</h3>
          <form onSubmit={this.addIssue}>
            <input
              type="text"
              placeholder="Issue Title"
              value={this.state.title}
              onChange={(e) => this.setState({ title: e.target.value })}
            />
            <input
              type="text"
              placeholder="Issue Description"
              value={this.state.description}
              onChange={(e) => this.setState({ description: e.target.value })}
            />
            <select
              value={this.state.status}
              onChange={(e) => this.setState({ status: e.target.value })}
            >
              <option value="open">open</option>
              <option value="pending">pending</option>
              <option value="closed">closed</option>
            </select>
            <button type="submit">Add Issue</button>
          </form>
        </div>

        <div>
          <h3>Issue Details</h3>
          {this.state.loading ? (
            <h3 className="loading">Loading Issues...</h3>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th>status</th>
                  <th>priority</th>
                </tr>
              </thead>
              <tbody>
                {this.state.issues.map((issue) => (
                  <tr key={issue.id}>
                    <td>{issue.id}</td>
                    <td>{issue.title}</td>
                    <td>{issue.description}</td>
                    <td>{issue.status}</td>
                    <td>{issue.priority}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    );
  }
}

export default App;