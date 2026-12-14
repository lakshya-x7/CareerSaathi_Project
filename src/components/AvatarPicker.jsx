import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";

import { db } from "../firebase";
import "./AvatarPicker.css";

const AVATARS = [
  {
    id: "student-boy",
    name: "Student Boy",
    description: "Curious learner",
    image: "/avatars/student-boy.png",
  },
  {
    id: "student-girl",
    name: "Student Girl",
    description: "Passionate learner",
    image: "/avatars/student-girl.png",
  },
  {
    id: "child",
    name: "Child",
    description: "Bright and curious",
    image: "/avatars/child.png",
  },
  {
    id: "young-man",
    name: "Young Man",
    description: "Focused and determined",
    image: "/avatars/young-man.png",
  },
  {
    id: "young-woman",
    name: "Young Woman",
    description: "Confident and ambitious",
    image: "/avatars/young-woman.png",
  },
  {
    id: "tech-developer",
    name: "Tech Developer",
    description: "Builds the future",
    image: "/avatars/tech-developer.png",
  },
  {
    id: "cyber-guardian",
    name: "Cyber Guardian",
    description: "Keeps the digital world safe",
    image: "/avatars/cyber-guardian.png",
  },
  {
    id: "scientist",
    name: "Scientist",
    description: "Explores new possibilities",
    image: "/avatars/scientist.png",
  },
  {
    id: "career-hero",
    name: "Career Hero",
    description: "Dreams bigger",
    image: "/avatars/career-hero.png",
  },
  {
    id: "explorer",
    name: "Explorer",
    description: "Always ready for new worlds",
    image: "/avatars/explorer.png",
  },
];

function AvatarPicker({
  currentUser,
  selectedAvatar,
  onClose,
  onSaved,
}) {
  const [selected, setSelected] = useState(
    selectedAvatar || "student-boy"
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const saveAvatar = async () => {
    if (!currentUser) {
      setError("Please login first.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await updateDoc(
        doc(db, "users", currentUser.uid),
        {
          avatarId: selected,
          updatedAt: new Date(),
        }
      );

      const avatar = AVATARS.find(
        (item) => item.id === selected
      );

      const cachedProfile =
        localStorage.getItem("careerSaathiProfile");

      let profile = {};

      if (cachedProfile) {
        try {
          profile = JSON.parse(cachedProfile);
        } catch {
          profile = {};
        }
      }

      localStorage.setItem(
        "careerSaathiProfile",
        JSON.stringify({
          ...profile,
          avatarId: selected,
        })
      );

      onSaved(selected, avatar);
      onClose();
    } catch (err) {
      console.error("Avatar save error:", err);
      setError("Unable to save avatar. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="avatar-modal-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="avatar-modal">
        <button
          className="avatar-close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>

        <div className="avatar-modal-header">
          <span className="avatar-modal-badge">
            ✨ PERSONALIZE
          </span>

          <h2>
            Choose Your{" "}
            <span>CareerSaathi</span> Avatar
          </h2>

          <p>
            Select an avatar that represents you.
            You can change it anytime.
          </p>
        </div>

        <div className="avatar-grid">
          {AVATARS.map((avatar, index) => {
            const isSelected = selected === avatar.id;

            return (
              <button
                key={avatar.id}
                type="button"
                className={
                  isSelected
                    ? "avatar-card selected"
                    : "avatar-card"
                }
                onClick={() => setSelected(avatar.id)}
                style={{
                  "--avatar-delay": `${index * 0.04}s`,
                }}
              >
                <div className="avatar-image-wrap">
                  <img
                    src={avatar.image}
                    alt={avatar.name}
                  />
                </div>

                <div className="avatar-card-info">
                  <strong>
                    {index + 1}. {avatar.name}
                  </strong>

                  <span>{avatar.description}</span>
                </div>

                <div className="avatar-radio">
                  {isSelected && <span>✓</span>}
                </div>
              </button>
            );
          })}
        </div>

        {error && (
          <div className="avatar-error">
            {error}
          </div>
        )}

        <div className="avatar-modal-footer">
          <button
            type="button"
            className="avatar-cancel"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            type="button"
            className="avatar-save"
            onClick={saveAvatar}
            disabled={saving}
          >
            {saving ? "Saving..." : "✓ Save Avatar"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default AvatarPicker;