import React, { useState } from "react";
import { Card, Button, Badge, Modal } from "react-bootstrap";

/** Utility functions **/
function stripHtmlTags(html = "") {
  const withBreaks = html.replace(/<(br|p)[^>]*>/gi, "\n");
  const noTags = withBreaks.replace(/<[^>]*>/g, " ");
  return noTags.replace(/\s+/g, " ").trim();
}

function decodeHtmlEntities(text = "") {
  if (typeof window === "undefined" || !text) return text;
  const textarea = document.createElement("textarea");
  textarea.innerHTML = text;
  return textarea.value;
}

/** Job Component **/
export default function Job({ job }) {
  const [showModal, setShowModal] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const rawDesc = job.description || job.body || job.summary || "";
  const cleaned = decodeHtmlEntities(stripHtmlTags(rawDesc));
  const preview =
    cleaned.length > 220 && !expanded
      ? cleaned.slice(0, 220) + "..."
      : cleaned;

  const logo =
    job.company_logo ||
    job.logo ||
    job.company_logo_url ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(
      job.company || "Company"
    )}&background=random`;

  const location =
    job.candidate_required_location ||
    job.location ||
    "Location not specified";
  const salary =
    job.salary || job.salary_range || job.salary_min || job.salary_max
      ? `${job.salary || job.salary_range || `${job.salary_min || ""} - ${
          job.salary_max || ""
        }`}`
      : null;

  return (
    <>
      <Card className="shadow-sm mb-3 border-0 rounded-3 hover-card">
        <Card.Body>
          <div className="d-flex align-items-start">
            {/* Company Logo */}
            <img
              src={logo}
              alt={job.company || "Company Logo"}
              style={{
                width: 70,
                height: 70,
                objectFit: "cover",
                borderRadius: 10,
                marginRight: 16,
                border: "1px solid #eee",
                background: "#fff",
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://cdn-icons-png.flaticon.com/512/3135/3135768.png";
              }}
            />

            <div style={{ flex: 1 }}>
              <div className="d-flex justify-content-between align-items-start">
                <div>
                  <h5 className="mb-1 fw-semibold" style={{ color: "#0A58CA" }}>
                    {job.title || "Untitled Role"}
                  </h5>
                  <div className="text-muted small">
                    {job.company || "Unknown Company"}
                  </div>
                  <div className="text-muted small mt-1">
                    📍 {location}
                  </div>
                  {salary && (
                    <div
                      className="small mt-1"
                      style={{ color: "#198754", fontWeight: "500" }}
                    >
                      💰 {salary}
                    </div>
                  )}
                </div>

                <div style={{ textAlign: "right" }}>
                  {job.type && (
                    <Badge bg="info" className="mb-2">
                      {job.type}
                    </Badge>
                  )}
                </div>
              </div>

              <p
                className="text-secondary small mt-3 mb-2"
                style={{ whiteSpace: "pre-wrap" }}
              >
                {preview}
              </p>

              <div className="d-flex justify-content-between align-items-center">
                <div>
                  {cleaned.length > 220 && (
                    <button
                      className="btn btn-link btn-sm p-0"
                      onClick={() => setExpanded((v) => !v)}
                    >
                      {expanded ? "Read less" : "Read more"}
                    </button>
                  )}
                </div>

                <div>
                  <Button
                    variant="outline-primary"
                    size="sm"
                    className="me-2"
                    onClick={() => setShowModal(true)}
                  >
                    View Details
                  </Button>
                  {job.url ? (
                    <a
                      href={job.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      Apply Now
                    </a>
                  ) : (
                    <Button variant="primary" size="sm" disabled>
                      Apply Now
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>

      {/* Job Detail Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{job.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ maxHeight: "65vh", overflowY: "auto" }}>
          <div className="d-flex align-items-center mb-3">
            <img
              src={logo}
              alt={job.company || "Company Logo"}
              style={{
                width: 60,
                height: 60,
                objectFit: "cover",
                borderRadius: 8,
                marginRight: 12,
                border: "1px solid #eee",
                background: "#fff",
              }}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src =
                  "https://cdn-icons-png.flaticon.com/512/3135/3135768.png";
              }}
            />
            <div>
              <div className="fw-semibold">{job.company}</div>
              <div className="text-muted small">📍 {location}</div>
              {salary && (
                <div className="small mt-1 text-success">💰 {salary}</div>
              )}
            </div>
          </div>

          <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
            {cleaned || "No description available."}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
          {job.url && (
            <a
              href={job.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              Apply Now
            </a>
          )}
        </Modal.Footer>
      </Modal>

      <style>{`
        .hover-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 22px rgba(0,0,0,0.08);
          transition: all 0.25s ease;
        }
      `}</style>
    </>
  );
}












