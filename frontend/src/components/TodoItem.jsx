import React, { useState, useEffect, useRef } from "react";
import { Trash2, Edit2, Calendar, Check, Save, X, Clock } from "lucide-react";
import GlassCard from "./GlassCard";
import gsap from "gsap";

const TodoItem = ({ todo, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDesc, setEditDesc] = useState(todo.description);
  const [editPriority, setEditPriority] = useState(todo.priority);
  const [editCategory, setEditCategory] = useState(todo.category);
  const [editDueDate, setEditDueDate] = useState(
    todo.dueDate ? todo.dueDate.split("T")[0] : "",
  );

  const itemRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      itemRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
    );
  }, []);

  const handleToggleComplete = () => {
    gsap.to(itemRef.current, {
      scale: 0.98,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        onUpdate(todo._id, { completed: !todo.completed });
      },
    });
  };

  const handleSave = () => {
    if (!editTitle.trim()) return;
    onUpdate(todo._id, {
      title: editTitle,
      description: editDesc,
      priority: editPriority,
      category: editCategory,
      dueDate: editDueDate ? new Date(editDueDate).toISOString() : null,
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDesc(todo.description);
    setEditPriority(todo.priority);
    setEditCategory(todo.category);
    setEditDueDate(todo.dueDate ? todo.dueDate.split("T")[0] : "");
    setIsEditing(false);
  };

  const handleDelete = () => {
    gsap.to(itemRef.current, {
      opacity: 0,
      x: -50,
      height: 0,
      marginBottom: 0,
      paddingTop: 0,
      paddingBottom: 0,
      borderWidth: 0,
      duration: 0.35,
      ease: "power3.inOut",
      onComplete: () => {
        onDelete(todo._id);
      },
    });
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const isOverdue =
    todo.dueDate && new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <div
      ref={itemRef}
      style={{ marginBottom: "16px", willChange: "transform, opacity" }}
    >
      <GlassCard
        className={`todo-card ${todo.completed ? "completed" : ""}`}
        style={{
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          background: todo.completed
            ? "rgba(99, 102, 241, 0.05)"
            : "var(--glass-bg)",
          borderLeft: `5px solid ${
            todo.completed
              ? "var(--text-muted)"
              : todo.priority === "high"
                ? "var(--priority-high)"
                : todo.priority === "medium"
                  ? "var(--priority-medium)"
                  : "var(--priority-low)"
          }`,
        }}
      >
        {isEditing ? (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="glass-input"
              style={{ fontWeight: 600, fontSize: "1rem" }}
              placeholder="Task Title"
            />
            <textarea
              value={editDesc}
              onChange={(e) => setEditDesc(e.target.value)}
              className="glass-input"
              style={{
                minHeight: "60px",
                resize: "vertical",
                fontSize: "0.9rem",
              }}
              placeholder="Description (optional)"
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "10px",
              }}
            >
              <div>
                <label
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Priority
                </label>
                <select
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value)}
                  className="glass-input"
                  style={{ padding: "8px 12px" }}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              <div>
                <label
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    color: "var(--text-muted)",
                    marginBottom: "4px",
                    display: "block",
                  }}
                >
                  Category
                </label>
                <select
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                  className="glass-input"
                  style={{ padding: "8px 12px" }}
                >
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Design">Design</option>
                  <option value="Finance">Finance</option>
                  <option value="General">General</option>
                </select>
              </div>
            </div>

            <div>
              <label
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  marginBottom: "4px",
                  display: "block",
                }}
              >
                Due Date
              </label>
              <input
                type="date"
                value={editDueDate}
                onChange={(e) => setEditDueDate(e.target.value)}
                className="glass-input"
                style={{ padding: "8px 12px" }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                marginTop: "4px",
              }}
            >
              <button
                onClick={handleCancel}
                className="outline-btn"
                style={{ padding: "8px 16px", fontSize: "0.85rem" }}
              >
                <X size={16} /> Cancel
              </button>
              <button
                onClick={handleSave}
                className="glow-btn"
                style={{ padding: "8px 16px", fontSize: "0.85rem" }}
              >
                <Save size={16} /> Save
              </button>
            </div>
          </div>
        ) : (
          <>
            <div
              style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}
            >
              <div
                className={`custom-checkbox ${todo.completed ? "checked" : ""}`}
                onClick={handleToggleComplete}
              >
                {todo.completed && <Check size={14} />}
              </div>

              <div style={{ flexGrow: 1 }}>
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    textDecoration: todo.completed ? "line-through" : "none",
                    color: todo.completed
                      ? "var(--text-muted)"
                      : "var(--text-main)",
                    transition: "var(--transition-fast)",
                  }}
                >
                  {todo.title}
                </h3>
                {todo.description && (
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      marginTop: "4px",
                      textDecoration: todo.completed ? "line-through" : "none",
                    }}
                  >
                    {todo.description}
                  </p>
                )}
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                {!todo.completed && (
                  <button
                    onClick={() => setIsEditing(true)}
                    style={{
                      background: "transparent",
                      cursor: "pointer",
                      color: "var(--text-muted)",
                      padding: "4px",
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.color = "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = "var(--text-muted)")
                    }
                  >
                    <Edit2 size={16} />
                  </button>
                )}
                <button
                  onClick={handleDelete}
                  style={{
                    background: "transparent",
                    cursor: "pointer",
                    color: "var(--text-muted)",
                    padding: "4px",
                  }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.color = "var(--priority-high)")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = "var(--text-muted)")
                  }
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: "12px",
                marginTop: "4px",
                fontSize: "0.8rem",
                borderTop: "1px solid rgba(255,255,255,0.05)",
                paddingTop: "10px",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  color: "var(--text-muted)",
                  fontWeight: 500,
                }}
              >
                <span
                  className={`cat-dot ${todo.category || "General"}`}
                ></span>
                {todo.category || "General"}
              </span>

              <span className={`priority-tag ${todo.priority}`}>
                {todo.priority}
              </span>

              {todo.dueDate && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    color: isOverdue
                      ? "var(--priority-high)"
                      : "var(--text-muted)",
                    fontWeight: isOverdue ? 600 : 500,
                  }}
                >
                  <Calendar size={12} />
                  {formatDate(todo.dueDate)}
                  {isOverdue && (
                    <span
                      style={{ fontSize: "0.7rem", textTransform: "uppercase" }}
                    >
                      (Overdue)
                    </span>
                  )}
                </span>
              )}

              {todo.completed && todo.completedAt && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    color: "var(--priority-low)",
                    fontWeight: 500,
                  }}
                >
                  <Clock size={12} />
                  Completed {formatDate(todo.completedAt)}
                </span>
              )}
            </div>
          </>
        )}
      </GlassCard>
    </div>
  );
};

export default TodoItem;
