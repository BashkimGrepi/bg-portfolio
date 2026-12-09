import { GraduationCap, Languages, MapPin } from "lucide-react";

import { profile } from "@/content/profile";

import { ProfileInfoCard } from "./ProfileInfoCard";

export function ProfileInformation() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      <ProfileInfoCard icon={MapPin} label="Location">
        <p className="font-semibold">{profile.location}</p>
      </ProfileInfoCard>

      <ProfileInfoCard icon={GraduationCap} label="Education">
        <p className="font-semibold">{profile.education.institution}</p>

        <p className="typography-secondary">{profile.education.specialization}</p>

        <p className="typography-secondary">{profile.education.status}</p>
      </ProfileInfoCard>

      <ProfileInfoCard icon={Languages} label="Languages">
        <dl className="space-y-3">
          {profile.languages.map((language) => (
            <div key={language.name} className="flex flex-wrap items-center justify-between gap-2">
              <dt className="text-sm font-medium">{language.name}</dt>

              <dd className="text-sm text-muted">{language.proficiency}</dd>
            </div>
          ))}
        </dl>
      </ProfileInfoCard>
    </div>
  );
}
