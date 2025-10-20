import React, { useState } from "react";
import "./SegmentModal.css";

const schemaOptions = [
  { label: "First Name", value: "first_name", type: "user" },
  { label: "Last Name", value: "last_name", type: "user" },
  { label: "Gender", value: "gender", type: "user" },
  { label: "Age", value: "age", type: "user" },
  { label: "Account Name", value: "account_name", type: "group" },
  { label: "City", value: "city", type: "group" },
  { label: "State", value: "state", type: "group" },
];

const SegmentModal = ({ onClose }) => {
  const [segmentName, setSegmentName] = useState("");
  const [selectedSchema, setSelectedSchema] = useState("");
  const [schemas, setSchemas] = useState([]);
  const [error, setError] = useState("");


  const handleAddSchema = () => {
    if (!selectedSchema) {
      setError("Please select a schema");
      return;
    }

    if (!schemas.includes(selectedSchema)) {
      setSchemas([...schemas, selectedSchema]);
      setSelectedSchema("");
      setError("");
    }
  };

  const handleRemove = (schema) => {
    setSchemas(schemas.filter((s) => s !== schema));
  };

  const handleSchemaChange = (index, newValue) => {
    if (schemas.includes(newValue)) {
      alert("This schema is already selected");
      return;
    }
    const updated = [...schemas];
    updated[index] = newValue;
    setSchemas(updated);
  };

  const handleSubmit = async () => {
    const formattedSchema = schemas.map((schema) => {
      const label = schemaOptions.find((opt) => opt.value === schema)?.label;
      return { [schema]: label };
    });

    const payload = {
      segment_name: segmentName,
      schema: formattedSchema,
    };

    console.log("payload", payload)

    const webhookURL = "https://wheadf48b8fabfbb60e0.free.beeceptor.com";

    await fetch(webhookURL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    alert("Segment saved successfully!");
    onClose();
  };

  const availableOptions = schemaOptions.filter(
    (opt) => !schemas.includes(opt.value)
  );

  return (
    <div className="overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h3>Saving Segment</h3>
        </div>

        <div className="modal-body">
          <label className="label">Enter the Name of the Segment</label>
          <input
            type="text"
            className="input-box"
            placeholder="Name of the segment"
            value={segmentName}
            onChange={(e) => setSegmentName(e.target.value)}
          />

          <p className="instruction">
            To save your segment, you need to add the schemas to build the query
          </p>

          <div className="traits-info">
            <span className="dot green"></span> User Traits
            <span className="dot pink"></span> Group Traits
          </div>

          <div className="blue-box">
            {schemas.map((schema, index) => {
              const type = schemaOptions.find(
                (opt) => opt.value === schema
              )?.type;
              return (
                <div className="schema-row" key={index}>
                  <span className={`dot ${type === "user" ? "green" : "pink"}`}></span>
                  <select
                    value={schema}
                    onChange={(e) => handleSchemaChange(index, e.target.value)}
                  >
                    {schemaOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <button
                    className="remove-btn"
                    onClick={() => handleRemove(schema)}
                  >
                    -
                  </button>
                </div>
              );
            })}

            {availableOptions.length > 0 && (
              <>
                <div className="schema-row" style={{ alignItems: "center" }}>
                  <span className="dot gray"></span>
                  <select
                    value={selectedSchema}
                    onChange={(e) => {
                      const value = e.target.value;
                      if (value) {
                        if (!schemas.includes(value)) {
                          setSchemas([...schemas, value]);
                        } else {
                          alert("This schema is already selected");
                        }
                        setSelectedSchema("");
                        setError("");
                      }
                    }}
                    style={{ flex: 1 }}
                  >
                    <option value="">Add schema to segment</option>
                    {availableOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                {error && (
                  <span
                    style={{ color: "red", fontSize: "12px", marginLeft: "30px" }}
                  >
                    {error}
                  </span>
                )}

                <p className="add-schema" onClick={handleAddSchema}>
                  + Add new schema
                </p>
              </>
            )}
          </div>
        </div>

        <div className="modal-footer">
          <button className="save-btn" onClick={handleSubmit}>
            Save the Segment
          </button>
          <button className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default SegmentModal;
