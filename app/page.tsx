import PostComposer from '../components/PostComposer';
import PostList from '../components/PostList';
import { getFeed } from '../lib/actions';
import { getServerSession } from 'next-auth';
import { authOptions } from '../lib/auth';

export default async function HomePage() {
  const session = await getServerSession(authOptions);
  const feed = await getFeed();
  return (
    <div className="space-y-4">
      {session && <PostComposer />}
      <PostList initialPosts={feed as any} />
    </div>
  );
}
