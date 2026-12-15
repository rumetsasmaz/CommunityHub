"use client";

import axios from "axios";
import { useState } from "react";
import Link from "next/link";
import { useClubs, ClubVisibility } from "@/hooks/use-clubs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, Users, Lock, Globe, AlertTriangle } from "lucide-react";

export default function ClubsPage() {
  const { clubs, isLoading, error, createClub } = useClubs();

  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [visibility, setVisibility] = useState<ClubVisibility>("PUBLIC");
  const [isSaving, setIsSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (name.trim().length < 2) {
      setFormError("Club name must be at least 2 characters.");
      return;
    }
    if (description.trim().length < 10) {
      setFormError("Description must be at least 10 characters.");
      return;
    }
    try {
      setIsSaving(true);
      await createClub({ name: name.trim(), description: description.trim(), visibility });
      setName("");
      setDescription("");
      setShowForm(false);
    } catch (err) {
      const message = axios.isAxiosError(err) ? err.response?.data?.message?.toString() : undefined;
      setFormError(message || "Could not create club.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto space-y-6 pb-24 font-base">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-black pb-8">
        <div>
          <h1
            className="text-5xl md:text-7xl font-black font-heading tracking-tighter text-white mb-2"
            style={{ WebkitTextStroke: "2px black" }}
          >
            CLUBS
          </h1>
          <p className="font-bold text-gray-400 uppercase tracking-widest text-sm flex items-center gap-2">
            <Users className="h-5 w-5" /> Find a club or start your own
          </p>
        </div>
        <Button onClick={() => setShowForm((v) => !v)} className="border-2 border-black font-black uppercase">
          <Plus className="h-4 w-4 mr-2" /> Create club
        </Button>
      </div>

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] rounded-base p-6 space-y-4"
        >
          <div className="space-y-1">
            <label htmlFor="club-name" className="font-black uppercase text-sm">Name</label>
            <Input id="club-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} />
          </div>
          <div className="space-y-1">
            <label htmlFor="club-description" className="font-black uppercase text-sm">Description</label>
            <textarea
              id="club-description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={1000}
              rows={3}
              className="w-full border-2 border-black rounded-base p-2 font-base"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="club-visibility" className="font-black uppercase text-sm">Visibility</label>
            <select
              id="club-visibility"
              value={visibility}
              onChange={(e) => setVisibility(e.target.value as ClubVisibility)}
              className="block border-2 border-black rounded-base p-2 font-bold"
            >
              <option value="PUBLIC">Public</option>
              <option value="PRIVATE">Private</option>
            </select>
          </div>
          {formError && <p className="text-red-600 font-bold text-sm">{formError}</p>}
          <div className="flex gap-2">
            <Button type="submit" disabled={isSaving} className="border-2 border-black font-black uppercase">
              {isSaving ? "Creating..." : "Create"}
            </Button>
            <Button type="button" variant="neutral" onClick={() => setShowForm(false)} className="border-2 border-black font-black uppercase">
              Cancel
            </Button>
          </div>
        </form>
      )}

      {error && (
        <div className="border-4 border-black bg-red-400 p-4 rounded-base flex items-center gap-3 font-bold">
          <AlertTriangle className="h-5 w-5" />
          {error.message || "Failed to load clubs. Is a community selected?"}
        </div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-40 border-2 border-black" />
          ))}
        </div>
      ) : clubs.length === 0 && !error ? (
        <div className="border-4 border-dashed border-black rounded-base p-12 text-center font-bold uppercase text-gray-500">
          No clubs yet. Create the first one!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clubs.map((club) => (
            <Link
              key={club.id}
              href={`/dashboard/clubs/${club.id}`}
              className="block bg-white border-4 border-black rounded-base p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <h2 className="font-black text-xl uppercase leading-tight">{club.name}</h2>
                {club.visibility === "PRIVATE" ? (
                  <Lock className="h-4 w-4 shrink-0" aria-label="Private" />
                ) : (
                  <Globe className="h-4 w-4 shrink-0" aria-label="Public" />
                )}
              </div>
              <p className="text-sm text-gray-600 line-clamp-3">{club.description}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
