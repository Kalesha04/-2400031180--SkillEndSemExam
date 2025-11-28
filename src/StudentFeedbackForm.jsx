// StudentFeedbackForm.jsx
// Single-file React component (Tailwind CSS + Framer Motion optional) ready to copy into your project.
// Features:
// - Student details (name, roll, class, course, semester)
// - Multiple rating sliders (1-5) + optional star picker
// - Multiple-choice select for instructor, delivery, materials
// - Comments, anonymous toggle
// - Client-side validation
// - Save to localStorage and view previous responses
// - Export all responses as CSV

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function StudentFeedbackForm() {
  const initial = {
    studentName: '',
    rollNumber: '',
    className: '',
    course: '',
    semester: '',
    instructor: '',
    clarity: 4,
    engagement: 4,
    materials: 4,
    pace: 4,
    overall: 4,
    recommend: 'Yes',
    comments: '',
    anonymous: false,
    date: '',
  };

  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saved, setSaved] = useState([]);
  const STORAGE_KEY = 'student_feedback_responses_v1';

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) setSaved(JSON.parse(raw));
  }, []);

  useEffect(() => {
    // keep date updated when user types
    setForm((f) => ({ ...f, date: new Date().toISOString() }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  function validate() {
    const err = {};
    if (!form.anonymous) {
      if (!form.studentName.trim()) err.studentName = 'Student name is required';
      if (!form.rollNumber.trim()) err.rollNumber = 'Roll number is required';
      if (!form.className.trim()) err.className = 'Class is required';
    }
    if (!form.course.trim()) err.course = 'Course is required';
    if (!form.instructor.trim()) err.instructor = 'Instructor is required';
    return err;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const err = validate();
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    const entry = { ...form, id: Date.now() };
    const next = [entry, ...saved];
    setSaved(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setForm(initial);
    setErrors({});
    alert('Feedback submitted — thanks!');
  }

  function resetAll() {
    if (!confirm('Clear all saved feedback entries from localStorage?')) return;
    localStorage.removeItem(STORAGE_KEY);
    setSaved([]);
  }

  function exportCSV() {
    if (!saved.length) {
      alert('No responses to export.');
      return;
    }
    const headers = [
      'id','date','studentName','rollNumber','className','course','semester','instructor',
      'clarity','engagement','materials','pace','overall','recommend','anonymous','comments'
    ];
    const rows = saved.map(s => headers.map(h => {
      const v = s[h];
      if (typeof v === 'string') return '"' + v.replace(/"/g,'""') + '"';
      return v === undefined ? '' : v;
    }).join(','));

    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student_feedback_export.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function simpleStar(rating, name) {
    return (
      <div className="flex gap-1">
        {[1,2,3,4,5].map(n => (
          <button
            key={n}
            type="button"
            aria-label={`${name}-${n}`}
            onClick={() => setForm(f => ({ ...f, [name]: n }))}
            className={`rounded px-2 py-1 text-sm font-medium transition-shadow focus:outline-none ${form[name] >= n ? 'shadow-md' : 'border'} `}
          >
            {n}
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <motion.header initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-2xl font-semibold">Student Feedback Form</h1>
        <p className="text-sm text-gray-600">Clean, accessible form — copy this component into your React app.</p>
      </motion.header>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white rounded-2xl p-6 shadow">
        <div className="md:col-span-2 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {!form.anonymous && (
              <>
                <label className="block">
                  <span className="text-sm font-medium">Student name</span>
                  <input name="studentName" value={form.studentName} onChange={handleChange}
                    className="mt-1 block w-full rounded-md border p-2" placeholder="Full name" />
                  {errors.studentName && <small className="text-red-600">{errors.studentName}</small>}
                </label>

                <label className="block">
                  <span className="text-sm font-medium">Roll number</span>
                  <input name="rollNumber" value={form.rollNumber} onChange={handleChange}
                    className="mt-1 block w-full rounded-md border p-2" placeholder="e.g. 20BCE123" />
                  {errors.rollNumber && <small className="text-red-600">{errors.rollNumber}</small>}
                </label>
              </>
            )}

            <label className="block">
              <span className="text-sm font-medium">Class / Year</span>
              <input name="className" value={form.className} onChange={handleChange}
                className="mt-1 block w-full rounded-md border p-2" placeholder="e.g. B.Tech CSE" />
              {errors.className && <small className="text-red-600">{errors.className}</small>}
            </label>

            <label className="block">
              <span className="text-sm font-medium">Course / Subject</span>
              <input name="course" value={form.course} onChange={handleChange}
                className="mt-1 block w-full rounded-md border p-2" placeholder="e.g. Data Structures" />
              {errors.course && <small className="text-red-600">{errors.course}</small>}
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm font-medium">Semester</span>
              <select name="semester" value={form.semester} onChange={handleChange} className="mt-1 block w-full rounded-md border p-2">
                <option value="">Select semester</option>
                <option>Semester 1</option>
                <option>Semester 2</option>
                <option>Semester 3</option>
                <option>Semester 4</option>
                <option>Semester 5</option>
                <option>Semester 6</option>
                <option>Semester 7</option>
                <option>Semester 8</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-medium">Instructor</span>
              <input name="instructor" value={form.instructor} onChange={handleChange}
                className="mt-1 block w-full rounded-md border p-2" placeholder="Instructor name" />
              {errors.instructor && <small className="text-red-600">{errors.instructor}</small>}
            </label>
          </div>

          <section className="space-y-3">
            <h3 className="font-medium">Rate the course (1 - Poor, 5 - Excellent)</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block">
                <span className="text-sm">Clarity of teaching</span>
                <div className="flex items-center justify-between mt-1">
                  {simpleStar(form.clarity, 'clarity')}
                  <input type="range" min="1" max="5" name="clarity" value={form.clarity} onChange={handleChange} />
                </div>
              </label>

              <label className="block">
                <span className="text-sm">Engagement & interaction</span>
                <div className="flex items-center justify-between mt-1">
                  {simpleStar(form.engagement, 'engagement')}
                  <input type="range" min="1" max="5" name="engagement" value={form.engagement} onChange={handleChange} />
                </div>
              </label>

              <label className="block">
                <span className="text-sm">Quality of materials</span>
                <div className="flex items-center justify-between mt-1">
                  {simpleStar(form.materials, 'materials')}
                  <input type="range" min="1" max="5" name="materials" value={form.materials} onChange={handleChange} />
                </div>
              </label>

              <label className="block">
                <span className="text-sm">Pace of the course</span>
                <div className="flex items-center justify-between mt-1">
                  {simpleStar(form.pace, 'pace')}
                  <input type="range" min="1" max="5" name="pace" value={form.pace} onChange={handleChange} />
                </div>
              </label>

              <label className="block sm:col-span-2">
                <span className="text-sm">Overall experience</span>
                <div className="flex items-center justify-between mt-1">
                  {simpleStar(form.overall, 'overall')}
                  <input type="range" min="1" max="5" name="overall" value={form.overall} onChange={handleChange} />
                </div>
              </label>
            </div>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block">
              <span className="text-sm font-medium">Would you recommend this course?</span>
              <select name="recommend" value={form.recommend} onChange={handleChange} className="mt-1 block w-full rounded-md border p-2">
                <option>Yes</option>
                <option>Maybe</option>
                <option>No</option>
              </select>
            </label>

            <label className="block">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Submit anonymously</span>
                <input name="anonymous" type="checkbox" checked={form.anonymous} onChange={handleChange} />
              </div>
            </label>
          </div>

          <label className="block">
            <span className="text-sm font-medium">Comments</span>
            <textarea name="comments" value={form.comments} onChange={handleChange} rows={4}
              className="mt-1 block w-full rounded-md border p-2" placeholder="Your feedback, suggestions or improvements..." />
          </label>

          <div className="flex gap-3">
            <motion.button whileTap={{ scale: 0.98 }} type="submit" className="px-4 py-2 rounded-xl shadow bg-indigo-600 text-white font-medium">Submit Feedback</motion.button>
            <button type="button" onClick={() => { setForm(initial); setErrors({}); }} className="px-4 py-2 rounded-xl border">Reset</button>
            <button type="button" onClick={exportCSV} className="px-4 py-2 rounded-xl border">Export CSV</button>
          </div>
        </div>

        <aside className="space-y-4 p-4 bg-gray-50 rounded-xl">
          <div>
            <h4 className="font-medium">Quick preview</h4>
            <p className="text-sm text-gray-600">See how the submission will look before you submit.</p>
            <div className="mt-2 text-sm">
              <p><strong>Name:</strong> {form.anonymous ? 'Anonymous' : form.studentName || '—'}</p>
              <p><strong>Course:</strong> {form.course || '—'}</p>
              <p><strong>Instructor:</strong> {form.instructor || '—'}</p>
              <p><strong>Overall:</strong> {form.overall}/5</p>
            </div>
          </div>

          <div>
            <h4 className="font-medium">Saved submissions</h4>
            <p className="text-sm text-gray-600">{saved.length} saved locally (localStorage).</p>
            <div className="max-h-40 overflow-auto mt-2 text-xs">
              {saved.length === 0 && <div className="text-gray-500">No submissions yet.</div>}
              {saved.map(s => (
                <div key={s.id} className="mb-2 p-2 border rounded">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium">{s.anonymous ? 'Anonymous' : s.studentName || '—'}</div>
                      <div className="text-gray-500 text-xs">{new Date(s.date).toLocaleString()}</div>
                    </div>
                    <div className="text-right text-xs">
                      <div>{s.course}</div>
                      <div className="mt-1">Overall: {s.overall}/5</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(saved))}
                className="px-3 py-1 rounded border text-xs">Copy JSON</button>
              <button type="button" onClick={resetAll} className="px-3 py-1 rounded border text-xs">Clear all</button>
            </div>
          </div>

          <div className="text-xs text-gray-500">
            Tip: This component stores responses in localStorage. For production, send submissions to your server/API.
          </div>
        </aside>
      </form>

      <footer className="mt-6 text-sm text-gray-600">Built with ❤️ — tweak fields or validation to match your institution's needs.</footer>
    </div>
  );
}
