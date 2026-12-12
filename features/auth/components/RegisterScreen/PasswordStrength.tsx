const PasswordStrength = ({password}: {password: string}) => {
  const strength = getPasswordStrength(password);

  return (
    <div className="mt-2 h-4 flex items-center justify-between gap-2">
      {password ? (
        <>
          <div className="flex gap-1 flex-1">
            {[1, 2, 3].map((level) => (
              <div
                key={level}
                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                  strength.score >= level ? strength.color : 'bg-border-light'
                }`}
              />
            ))}
          </div>
          <span
            className={`text-[10px] uppercase tracking-wider font-bold w-14 text-right ${strength.textClass}`}
          >
            {strength.label}
          </span>
        </>
      ) : null}
    </div>
  );
};

const getPasswordStrength = (pass: string) => {
  if (!pass) return {score: 0, label: '', color: 'bg-transparent'};
  let score = 0;
  if (pass.length >= 8) score += 1;
  if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score += 1;
  if (/[0-9!@#$%^&*]/.test(pass)) score += 1;

  if (score === 1) return {score: 1, label: 'Weak', color: 'bg-red-500', textClass: 'text-red-500'};
  if (score === 2)
    return {score: 2, label: 'Medium', color: 'bg-yellow-500', textClass: 'text-yellow-500'};
  if (score >= 3)
    return {score: 3, label: 'Strong', color: 'bg-green-500', textClass: 'text-green-500'};
  return {score: 0, label: '', color: 'bg-transparent', textClass: ''};
};

export default PasswordStrength;
