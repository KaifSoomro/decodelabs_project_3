const { Todo } = require('../models');

exports.getAnalytics = async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.user.id });

    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const priorityCounts = { low: 0, medium: 0, high: 0 };
    todos.forEach(t => {
      const p = (t.priority || 'medium').toLowerCase();
      if (priorityCounts[p] !== undefined) {
        priorityCounts[p]++;
      } else {
        priorityCounts.medium++;
      }
    });
    const byPriority = Object.keys(priorityCounts).map(name => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value: priorityCounts[name]
    }));
    const categoryCounts = {};
    todos.forEach(t => {
      const cat = t.category || 'General';
      categoryCounts[cat] = (categoryCounts[cat] || 0) + 1;
    });
    const byCategory = Object.keys(categoryCounts).map(name => ({
      name,
      value: categoryCounts[name]
    }));

    const completionTrend = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const startOfDay = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0, 0);
      const endOfDay = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999);

      const createdCount = todos.filter(t => {
        const createdDate = new Date(t.createdAt);
        return createdDate >= startOfDay && createdDate <= endOfDay;
      }).length;

      const completedCount = todos.filter(t => {
        if (!t.completed || !t.completedAt) return false;
        const completedDate = new Date(t.completedAt);
        return completedDate >= startOfDay && completedDate <= endOfDay;
      }).length;

      completionTrend.push({
        date: dateLabel,
        created: createdCount,
        completed: completedCount
      });
    }

    res.json({
      summary: {
        total,
        completed,
        pending,
        completionRate
      },
      byPriority,
      byCategory,
      completionTrend
    });
  } catch (err) {
    console.error('Get analytics error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};
