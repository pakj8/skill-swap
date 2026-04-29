import dynamic from "next/dynamic";

const CreatableSelect = dynamic(() => import("react-select/creatable"), {
  ssr: false,
});

const SUGGESTIONS = {
  Tech: [
    "DSA",
    "React",
    "Node.js",
    "Python",
    "MongoDB",
    "GraphQL",
    "TypeScript",
    "Java",
    "C++",
    "Machine Learning",
    "Figma",
  ],
  Design: [
    "Figma",
    "UI Design",
    "Canva",
    "Photoshop",
    "Illustrator",
    "UX Research",
    "Sketch",
  ],
  Music: [
    "Guitar",
    "Piano",
    "Drums",
    "Singing",
    "Music Theory",
    "Violin",
    "DJ",
  ],
  Language: [
    "Spanish",
    "French",
    "Mandarin",
    "Hindi",
    "German",
    "Japanese",
    "Arabic",
  ],
  Academic: [
    "Mathematics",
    "Statistics",
    "Physics",
    "Chemistry",
    "Economics",
    "Biology",
  ],
  Fitness: ["Yoga", "Basketball", "Swimming", "Gym", "Meditation", "Running"],
  Arts: ["Photography", "Painting", "Drawing", "Filmmaking", "Writing"],
  Business: [
    "Finance",
    "Marketing",
    "Excel",
    "Public Speaking",
    "Entrepreneurship",
  ],
};

const ALL_OPTIONS = Object.entries(SUGGESTIONS).flatMap(([cat, skills]) =>
  skills.map((name) => ({ value: name, label: name, category: cat }))
);

const styles = {
  control: (b, s) => ({
    ...b,
    backgroundColor: "#fff",
    borderColor: s.isFocused ? "#4F46E5" : "#E5E7EB",
    borderRadius: "12px",
    padding: "2px 4px",
    boxShadow: "none",
    fontFamily: "Poppins,sans-serif",
    fontSize: "13px",
    "&:hover": { borderColor: "#4F46E5" },
  }),
  menu: (b) => ({
    ...b,
    backgroundColor: "#fff",
    border: "1px solid #E5E7EB",
    borderRadius: "12px",
    overflow: "hidden",
    fontFamily: "Poppins,sans-serif",
    fontSize: "13px",
  }),
  menuList: (b) => ({ ...b, padding: "4px" }),
  option: (b, s) => ({
    ...b,
    backgroundColor: s.isFocused ? "#EEF2FF" : "transparent",
    color: s.isFocused ? "#4F46E5" : "#1A1A2E",
    borderRadius: "8px",
    cursor: "pointer",
    padding: "8px 12px",
  }),
  multiValue: (b) => ({
    ...b,
    backgroundColor: "#EEF2FF",
    border: "1px solid #C7D2FE",
    borderRadius: "20px",
    padding: "1px 4px",
  }),
  multiValueLabel: (b) => ({
    ...b,
    color: "#4F46E5",
    fontSize: "12px",
    fontWeight: "600",
  }),
  multiValueRemove: (b) => ({
    ...b,
    color: "#4F46E5",
    borderRadius: "50%",
    "&:hover": { backgroundColor: "#4F46E5", color: "#fff" },
  }),
  input: (b) => ({ ...b, color: "#1A1A2E" }),
  placeholder: (b) => ({ ...b, color: "#9CA3AF", fontSize: "13px" }),
  noOptionsMessage: (b) => ({ ...b, color: "#9CA3AF" }),
  indicatorSeparator: (b) => ({ ...b, backgroundColor: "#E5E7EB" }),
};

export default function SkillSelect({ value = [], onChange, placeholder }) {
  const selectValue = value.map((s) => ({
    value: s.name,
    label: s.name,
    category: s.category,
  }));

  function handleChange(selected) {
    onChange(
      (selected || []).map((s) => ({
        name: s.value,
        category: s.category || "Other",
      }))
    );
  }

  function handleCreate(input) {
    onChange([...value, { name: input.trim(), category: "Other" }]);
  }

  return (
    <CreatableSelect
      isMulti
      value={selectValue}
      onChange={handleChange}
      onCreateOption={handleCreate}
      options={ALL_OPTIONS}
      styles={styles}
      placeholder={placeholder || "Search or type to add a skill..."}
      formatCreateLabel={(v) => `+ Add "${v}"`}
      noOptionsMessage={() => "Type a skill name to add it"}
      formatOptionLabel={(o) => (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span>{o.label}</span>
          {o.category && (
            <span
              style={{
                fontSize: "10px",
                color: "#4F46E5",
                background: "#EEF2FF",
                border: "1px solid #C7D2FE",
                borderRadius: "20px",
                padding: "1px 8px",
                marginLeft: "8px",
              }}
            >
              {o.category}
            </span>
          )}
        </div>
      )}
    />
  );
}
