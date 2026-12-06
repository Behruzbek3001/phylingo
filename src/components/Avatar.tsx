import { AvatarArt, getAvatar } from '../data/avatars';

/**
 * A student's avatar: an uploaded picture, one of the 32 preset illustrations, or (older profiles
 * and leaderboard rows) a Greek letter on a colour.
 */
export function Avatar({ glyph = 'λ', color = '#0f766e', size = 36, avatarId, avatarUrl }: { glyph?: string; color?: string; size?: number; avatarId?: string | null; avatarUrl?: string | null }) {
  if (avatarUrl) return <img className="avatar avatar-img" src={avatarUrl} alt="" width={size} height={size} style={{ width: size, height: size }} />;
  const def = getAvatar(avatarId ?? undefined);
  if (def) {
    return (
      <span className="avatar avatar-art" style={{ width: size, height: size }} aria-hidden="true">
        <AvatarArt def={def} size={size} />
      </span>
    );
  }
  return (
    <span className="avatar" style={{ width: size, height: size, background: color, fontSize: size * 0.5 }} aria-hidden="true">
      {glyph}
    </span>
  );
}

/** The signed-in student's own avatar, from their profile. */
export function MyAvatar({ profile, size }: { profile: { avatarGlyph: string; avatarColor: string; avatarId?: string; avatarUrl?: string }; size?: number }) {
  return <Avatar glyph={profile.avatarGlyph} color={profile.avatarColor} size={size} avatarId={profile.avatarId} avatarUrl={profile.avatarUrl} />;
}
