import { useEffect, useState } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Button from "../components/ui/Button";

import { supabase } from "../lib/supabase";
import { getProfile, updateProfile } from "../services/profileService";

export default function Profile() {
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");

  const [fullName, setFullName] = useState("");
  const [campus, setCampus] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  async function loadProfile() {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      setUserId(user.id);
      setEmail(user.email || "");

      const profile = await getProfile(user.id);

      setFullName(profile.full_name || "");
      setCampus(profile.campus || "");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    if (!userId) return;

    const cleanName = fullName.trim();

    if (cleanName.length < 2) {
      alert("Please enter your name (at least 2 characters).");
      return;
    }

    try {
      setSaving(true);

      await updateProfile(userId, {
        full_name: cleanName,
        campus: campus.trim(),
      });

      setFullName(cleanName);

      alert("✅ Profile updated successfully!");
    } catch (error: any) {
      console.error(error);
      alert(error?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-orange-50">
          <h1 className="text-3xl font-bold">
            Loading profile...
          </h1>
        </main>

        <Footer />
      </>
    );
  }

  if (!userId) {
    return (
      <>
        <Navbar />

        <main className="flex min-h-screen items-center justify-center bg-orange-50 px-4">
          <h1 className="text-center text-xl font-bold text-gray-800 sm:text-3xl">
            Please log in to view your profile.
          </h1>
        </main>

        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-orange-50">
        <section className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-16">
          <div className="rounded-2xl bg-white p-5 shadow-lg sm:rounded-3xl sm:p-10">

            <h1 className="text-2xl font-black text-gray-900 sm:text-4xl">
              👤 My Profile
            </h1>

            <p className="mt-2 text-sm text-gray-600 sm:mt-3 sm:text-base">
              Update how you appear to other students.
            </p>

            <div className="mt-5 rounded-xl bg-orange-50 p-3 text-xs text-orange-700 sm:text-sm">
              Your name is visible to buyers and sellers when you
              message them. Use a name people can recognize.
            </div>

            <form
              onSubmit={handleSave}
              className="mt-6 space-y-5 sm:mt-8 sm:space-y-6"
            >
              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Email
                </label>

                <input
                  type="email"
                  value={email}
                  disabled
                  className="w-full rounded-xl border bg-gray-100 p-3 text-sm text-gray-500 sm:p-4 sm:text-base"
                />

                <p className="mt-1.5 text-xs text-gray-500">
                  Email can't be changed.
                </p>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Full Name
                </label>

                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold sm:mb-2 sm:text-base">
                  Campus
                </label>

                <input
                  type="text"
                  list="profile-campus-options"
                  value={campus}
                  onChange={(e) => setCampus(e.target.value)}
                  placeholder="Select or type your campus"
                  className="w-full rounded-xl border p-3 text-sm outline-none focus:border-orange-500 sm:p-4 sm:text-base"
                />

                <datalist id="profile-campus-options">
                  <option value="LUANAR Bunda Campus" />
                  <option value="LUANAR City Campus" />
                  <option value="Chancellor College" />
                  <option value="Malawi Polytechnic (MUBAS)" />
                  <option value="Kamuzu University of Health Sciences" />
                  <option value="Mzuzu University" />
                  <option value="Malawi University of Science and Technology" />
                  <option value="Catholic University of Malawi" />
                  <option value="University of Livingstonia" />
                  <option value="DMI St. Eugene University" />
                </datalist>
              </div>

              <Button
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "💾 Save Changes"}
              </Button>
            </form>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
