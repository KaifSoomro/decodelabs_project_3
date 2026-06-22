import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  LogOut,
  Plus,
  Search,
  Filter,
  CheckCircle2,
  ListTodo,
  BarChart3,
  Sparkles,
  Calendar,
  PlusCircle,
  RefreshCw,
  X,
  AlertTriangle,
} from "lucide-react";
import GlassCard from "../components/GlassCard";
import ThemeToggle from "../components/ThemeToggle";
import TodoItem from "../components/TodoItem";
import AnalyticsPanel from "../components/AnalyticsPanel";
import { useAuth } from "../context/AuthContext";
import gsap from "gsap";

const Dashboard = () => {
  const { user, logout, authFetch } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("tasks"); // 'tasks' | 'analytics'

  const [todos, setTodos] = useState([]);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [networkError, setNetworkError] = useState("");

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState("General");
  const [newPriority, setNewPriority] = useState("medium");
  const [newDueDate, setNewDueDate] = useState("");

  const formRef = useRef(null);
  const fetchTodos = async () => {
    try {
      setNetworkError("");
      const response = await authFetch("/todos");
      const data = await response.json();
      setTodos(data);
    } catch (err) {
      console.error("Fetch todos failed:", err);
      setNetworkError(
        "Failed to fetch tasks. Please check your server connection.",
      );
    }
  };

  const fetchAnalytics = async () => {
    try {
      const response = await authFetch("/analytics");
      const data = await response.json();
      setAnalytics(data);
    } catch (err) {
      console.error("Fetch analytics failed:", err);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      setLoading(true);
      await Promise.all([fetchTodos(), fetchAnalytics()]);
      setLoading(false);
    };

    loadData();
  }, [user]);

  useEffect(() => {
    if (showCreateForm) {
      gsap.fromTo(
        formRef.current,
        { height: 0, opacity: 0, overflow: "hidden" },
        { height: "auto", opacity: 1, duration: 0.45, ease: "power3.out" },
      );
    }
  }, [showCreateForm]);

  const handleUpdateTodo = async (id, updatedFields) => {
    try {
      const response = await authFetch(`/todos/${id}`, {
        method: "PUT",
        body: JSON.stringify(updatedFields),
      });

      if (response.ok) {
        setTodos((prev) =>
          prev.map((t) =>
            t._id === id
              ? {
                  ...t,
                  ...updatedFields,
                  completedAt: updatedFields.completed
                    ? new Date().toISOString()
                    : null,
                }
              : t,
          ),
        );

        fetchAnalytics();
      }
    } catch (err) {
      console.error("Update todo failed:", err);
    }
  };

  const handleDeleteTodo = async (id) => {
    try {
      const response = await authFetch(`/todos/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setTodos((prev) => prev.filter((t) => t._id !== id));
        fetchAnalytics();
      }
    } catch (err) {
      console.error("Delete todo failed:", err);
    }
  };

  const handleCreateTodo = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    setSubmitting(true);
    try {
      const response = await authFetch("/todos", {
        method: "POST",
        body: JSON.stringify({
          title: newTitle,
          description: newDesc,
          category: newCategory,
          priority: newPriority,
          dueDate: newDueDate ? new Date(newDueDate).toISOString() : null,
        }),
      });

      if (response.ok) {
        const createdTask = await response.json();
        setTodos((prev) => [createdTask, ...prev]);

        setNewTitle("");
        setNewDesc("");
        setNewCategory("General");
        setNewPriority("medium");
        setNewDueDate("");
        setShowCreateForm(false);

        fetchAnalytics();
      }
    } catch (err) {
      console.error("Create todo failed:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const filteredTodos = todos.filter((todo) => {
    const matchesSearch =
      todo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      todo.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      filterStatus === "all"
        ? true
        : filterStatus === "completed"
          ? todo.completed
          : !todo.completed;

    const matchesPriority =
      filterPriority === "all" ? true : todo.priority === filterPriority;

    const matchesCategory =
      filterCategory === "all" ? true : todo.category === filterCategory;

    return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        paddingBottom: "80px",
        position: "relative",
      }}
    >
      <div className="blob-container">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div
        style={{
          maxWidth: "1200px",
          width: "90%",
          margin: "0 auto",
          paddingTop: "30px",
        }}
      >
        <header
          className="glass-panel"
          style={{
            padding: "16px 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "30px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "32px",
                height: "32px",
                borderRadius: "8px",
                background: "var(--accent-gradient)",
                display: "flex",
                alignItems: "center",
                justify: "center",
              }}
            >
              <Sparkles size={16} color="#fff" style={{ margin: "auto" }} />
            </div>
            <span
              style={{
                fontSize: "1.25rem",
                fontWeight: 800,
                fontFamily: "var(--font-heading)",
              }}
              className="accent-text"
            >
              AURA
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
            <span style={{ fontSize: "0.9rem", color: "var(--text-muted)" }}>
              Welcome,{" "}
              <strong style={{ color: "var(--text-main)" }}>
                {user?.username}
              </strong>
            </span>
            <ThemeToggle />
            <button
              onClick={logout}
              className="outline-btn"
              style={{
                padding: "8px 16px",
                borderRadius: "10px",
                fontSize: "0.85rem",
              }}
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </header>

        {networkError && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "16px",
              borderRadius: "16px",
              background: "rgba(239, 68, 68, 0.15)",
              color: "var(--priority-high)",
              marginBottom: "24px",
              fontSize: "0.9rem",
            }}
          >
            <AlertTriangle size={18} />
            <span>{networkError}</span>
            <button
              onClick={() => {
                fetchTodos();
                fetchAnalytics();
              }}
              style={{
                marginLeft: "auto",
                background: "transparent",
                cursor: "pointer",
                color: "var(--priority-high)",
                display: "flex",
                alignItems: "center",
                gap: "4px",
                fontWeight: 600,
              }}
            >
              <RefreshCw size={14} /> Retry
            </button>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "24px",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div
            className="glass-panel"
            style={{
              display: "flex",
              padding: "6px",
              gap: "4px",
              borderRadius: "14px",
            }}
          >
            <button
              onClick={() => setActiveTab("tasks")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 20px",
                borderRadius: "10px",
                fontSize: "0.9rem",
                fontWeight: 600,
                cursor: "pointer",
                background:
                  activeTab === "tasks"
                    ? "var(--accent-gradient)"
                    : "transparent",
                color: activeTab === "tasks" ? "#ffffff" : "var(--text-muted)",
                transition: "var(--transition-smooth)",
              }}
            >
              <ListTodo size={16} /> Tasks
            </button>
            <button
              onClick={() => setActiveTab("analytics")}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 20px",
                borderRadius: "10px",
                fontSize: "0.9rem",
                fontWeight: 600,
                cursor: "pointer",
                background:
                  activeTab === "analytics"
                    ? "var(--accent-gradient)"
                    : "transparent",
                color:
                  activeTab === "analytics" ? "#ffffff" : "var(--text-muted)",
                transition: "var(--transition-smooth)",
              }}
            >
              <BarChart3 size={16} /> Analytics
            </button>
          </div>

          {activeTab === "tasks" && (
            <button
              onClick={() => setShowCreateForm((prev) => !prev)}
              className="glow-btn"
              style={{
                padding: "10px 20px",
                borderRadius: "12px",
                fontSize: "0.9rem",
              }}
            >
              {showCreateForm ? (
                <>
                  <X size={16} /> Close Form
                </>
              ) : (
                <>
                  <Plus size={16} /> New Task
                </>
              )}
            </button>
          )}
        </div>

        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "300px",
            }}
          >
            <div
              className="glass-panel"
              style={{
                padding: "30px 50px",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <RefreshCw
                className="animate-spin"
                size={32}
                style={{
                  color: "var(--accent)",
                  animation: "spin 1.5s linear infinite",
                }}
              />
              <span style={{ fontSize: "0.95rem", color: "var(--text-muted)" }}>
                Synchronizing cloud workspace...
              </span>
            </div>
            <style>{`
              @keyframes spin {
                from { transform: rotate(0deg); }
                to { transform: rotate(360deg); }
              }
            `}</style>
          </div>
        ) : (
          <>
            {activeTab === "tasks" ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "24px",
                }}
              >
                {showCreateForm && (
                  <div ref={formRef} style={{ willChange: "height, opacity" }}>
                    <GlassCard
                      style={{
                        padding: "24px",
                        border: "1px solid var(--accent)",
                      }}
                    >
                      <form
                        onSubmit={handleCreateTodo}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "16px",
                        }}
                      >
                        <h3
                          style={{
                            fontSize: "1.1rem",
                            fontWeight: 700,
                            marginBottom: "4px",
                          }}
                        >
                          Create New Task
                        </h3>

                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "2fr 1fr",
                            gap: "16px",
                            width: "100%",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <label
                              style={{
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                color: "var(--text-muted)",
                              }}
                            >
                              Title *
                            </label>
                            <input
                              type="text"
                              value={newTitle}
                              onChange={(e) => setNewTitle(e.target.value)}
                              placeholder="What needs to be done?"
                              className="glass-input"
                              required
                            />
                          </div>

                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <label
                              style={{
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                color: "var(--text-muted)",
                              }}
                            >
                              Due Date
                            </label>
                            <div style={{ position: "relative" }}>
                              <Calendar
                                size={16}
                                style={{
                                  position: "absolute",
                                  left: "14px",
                                  top: "50%",
                                  transform: "translateY(-50%)",
                                  color: "var(--text-muted)",
                                  pointerEvents: "none",
                                }}
                              />
                              <input
                                type="date"
                                value={newDueDate}
                                onChange={(e) => setNewDueDate(e.target.value)}
                                className="glass-input"
                                style={{ paddingLeft: "42px" }}
                              />
                            </div>
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "6px",
                          }}
                        >
                          <label
                            style={{
                              fontSize: "0.75rem",
                              fontWeight: 600,
                              color: "var(--text-muted)",
                            }}
                          >
                            Description
                          </label>
                          <textarea
                            value={newDesc}
                            onChange={(e) => setNewDesc(e.target.value)}
                            placeholder="Add some details..."
                            className="glass-input"
                            style={{ minHeight: "60px", resize: "vertical" }}
                          />
                        </div>

                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "16px",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <label
                              style={{
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                color: "var(--text-muted)",
                              }}
                            >
                              Category
                            </label>
                            <select
                              value={newCategory}
                              onChange={(e) => setNewCategory(e.target.value)}
                              className="glass-input"
                            >
                              <option value="Work">Work</option>
                              <option value="Personal">Personal</option>
                              <option value="Design">Design</option>
                              <option value="Finance">Finance</option>
                              <option value="General">General</option>
                            </select>
                          </div>

                          <div
                            style={{
                              display: "flex",
                              flexDirection: "column",
                              gap: "6px",
                            }}
                          >
                            <label
                              style={{
                                fontSize: "0.75rem",
                                fontWeight: 600,
                                color: "var(--text-muted)",
                              }}
                            >
                              Priority
                            </label>
                            <select
                              value={newPriority}
                              onChange={(e) => setNewPriority(e.target.value)}
                              className="glass-input"
                            >
                              <option value="low">Low (Green)</option>
                              <option value="medium">Medium (Amber)</option>
                              <option value="high">High (Red)</option>
                            </select>
                          </div>
                        </div>

                        <div
                          style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            gap: "12px",
                            marginTop: "6px",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => setShowCreateForm(false)}
                            className="outline-btn"
                            style={{ padding: "10px 20px" }}
                          >
                            Cancel
                          </button>
                          <button
                            type="submit"
                            className="glow-btn"
                            style={{ padding: "10px 20px" }}
                            disabled={submitting}
                          >
                            {submitting ? (
                              "Saving..."
                            ) : (
                              <>
                                <PlusCircle size={16} /> Create Task
                              </>
                            )}
                          </button>
                        </div>
                      </form>
                    </GlassCard>
                  </div>
                )}

                <GlassCard style={{ padding: "20px" }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(180px, 1fr))",
                      gap: "16px",
                      alignItems: "end",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                        gridColumn: "span 2",
                      }}
                    >
                      <label
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--text-muted)",
                        }}
                      >
                        Search Tasks
                      </label>
                      <div style={{ position: "relative" }}>
                        <Search
                          size={16}
                          style={{
                            position: "absolute",
                            left: "14px",
                            top: "50%",
                            transform: "translateY(-50%)",
                            color: "var(--text-muted)",
                          }}
                        />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search by title, desc..."
                          className="glass-input"
                          style={{ paddingLeft: "42px" }}
                        />
                      </div>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <label
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--text-muted)",
                        }}
                      >
                        Status
                      </label>
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="glass-input"
                      >
                        <option value="all">All</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <label
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--text-muted)",
                        }}
                      >
                        Priority
                      </label>
                      <select
                        value={filterPriority}
                        onChange={(e) => setFilterPriority(e.target.value)}
                        className="glass-input"
                      >
                        <option value="all">All</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                    </div>

                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "6px",
                      }}
                    >
                      <label
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          color: "var(--text-muted)",
                        }}
                      >
                        Category
                      </label>
                      <select
                        value={filterCategory}
                        onChange={(e) => setFilterCategory(e.target.value)}
                        className="glass-input"
                      >
                        <option value="all">All</option>
                        <option value="Work">Work</option>
                        <option value="Personal">Personal</option>
                        <option value="Design">Design</option>
                        <option value="Finance">Finance</option>
                        <option value="General">General</option>
                      </select>
                    </div>
                  </div>
                </GlassCard>

                <div>
                  {filteredTodos.length === 0 ? (
                    <GlassCard
                      style={{
                        padding: "60px 40px",
                        textAlign: "center",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: "16px",
                      }}
                    >
                      <div
                        style={{
                          width: "56px",
                          height: "56px",
                          borderRadius: "50%",
                          background: "var(--accent-gradient-glow)",
                          display: "flex",
                          alignItems: "center",
                          justify: "center",
                          color: "var(--accent)",
                        }}
                      >
                        <ListTodo size={26} style={{ margin: "auto" }} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: "1.15rem", fontWeight: 700 }}>
                          No tasks match your selection
                        </h4>
                        <p
                          style={{
                            color: "var(--text-muted)",
                            fontSize: "0.85rem",
                            marginTop: "6px",
                            maxWidth: "350px",
                          }}
                        >
                          Clear your filters, search for something else, or
                          create a brand new task to get things moving.
                        </p>
                      </div>
                      {todos.length > 0 && (
                        <button
                          onClick={() => {
                            setSearchQuery("");
                            setFilterStatus("all");
                            setFilterPriority("all");
                            setFilterCategory("all");
                          }}
                          className="outline-btn"
                          style={{
                            padding: "8px 16px",
                            fontSize: "0.8rem",
                            borderRadius: "10px",
                          }}
                        >
                          Clear Filters
                        </button>
                      )}
                    </GlassCard>
                  ) : (
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      {filteredTodos.map((todo) => (
                        <TodoItem
                          key={todo._id}
                          todo={todo}
                          onUpdate={handleUpdateTodo}
                          onDelete={handleDeleteTodo}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <AnalyticsPanel data={analytics} />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
