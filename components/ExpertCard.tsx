interface ExpertProps {
  name: string;
  qualification: string;
  specialty: string;
  experience: string;
  bio: string;
  image: string;
  showBio?: boolean;
}

export default function ExpertCard({
  name,
  qualification,
  specialty,
  experience,
  bio,
  image,
  showBio = false,
}: ExpertProps) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition">
      <div className="h-64 w-full bg-slate-100 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top hover:scale-105 transition duration-300"
        />
      </div>
      <div className="p-6">
        <span className="text-xs font-semibold text-teal-600 bg-teal-50 px-2.5 py-1 rounded-full">
          {experience}
        </span>
        <h3 className="text-xl font-bold text-slate-900 mt-3">{name}</h3>
        <p className="text-sm font-medium text-slate-500">{qualification}</p>
        <p className="text-sm font-semibold text-teal-700 mt-1">{specialty}</p>
        {showBio && (
          <p className="mt-3 text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
            {bio}
          </p>
        )}
      </div>
    </div>
  );
}
