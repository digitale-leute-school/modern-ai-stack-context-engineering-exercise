"use client";

import { useState, useMemo } from "react";
import { PageHeader } from "@/components/PageHeader";
import { TeamMemberCard } from "@/components/TeamMemberCard";
import { teamMembers, type TeamMember } from "@/lib/team-data";

const DEPARTMENTS = ["Engineering", "Product", "Design", "Marketing", "People"] as const;

export default function TeamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState<TeamMember["department"] | "All">("All");

  const filteredMembers = useMemo(() => {
    return teamMembers.filter((member) => {
      // Department filter
      if (selectedDepartment !== "All" && member.department !== selectedDepartment) {
        return false;
      }

      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          member.name.toLowerCase().includes(query) ||
          member.role.toLowerCase().includes(query) ||
          member.location.toLowerCase().includes(query) ||
          member.email.toLowerCase().includes(query)
        );
      }

      return true;
    });
  }, [searchQuery, selectedDepartment]);

  return (
    <main>
      <PageHeader
        eyebrow="People"
        title="Team directory"
        description="Meet the people behind the product. This page currently renders all team members from static mock data."
      />

      <section className="directory-summary" aria-label="Directory summary">
        <p>
          <strong>{filteredMembers.length}</strong> team member{filteredMembers.length !== 1 ? "s" : ""} {selectedDepartment !== "All" && `in ${selectedDepartment}`}
        </p>
      </section>

      <section className="directory-filters" aria-label="Filter team members">
        <div className="filter-group">
          <label htmlFor="search-input" className="filter-label">
            Search
          </label>
          <input
            id="search-input"
            type="search"
            placeholder="Search by name, role, location, or email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <span className="filter-label">Department</span>
          <div className="department-filters" role="group" aria-label="Filter by department">
            <button
              onClick={() => setSelectedDepartment("All")}
              className={`filter-button ${selectedDepartment === "All" ? "active" : ""}`}
              aria-pressed={selectedDepartment === "All"}
            >
              All
            </button>
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`filter-button ${selectedDepartment === dept ? "active" : ""}`}
                aria-pressed={selectedDepartment === dept}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="team-grid" aria-label="Team members">
        {filteredMembers.length > 0 ? (
          filteredMembers.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))
        ) : (
          <p className="no-results">No team members found matching your search.</p>
        )}
      </section>
    </main>
  );
}
