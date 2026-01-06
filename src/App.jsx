// To render the all components project (1-4)

import UserList from "./features/users/UserList";
import PostViewer from "./features/posts/PostViewer";
import WeatherApp from "./features/weather/WeatherApp";
import GithubFinder from "./features/github/GithubFinder";

export default function App() {
  return (
    <>
      <h1 style={{color: "darkgreen" }}>React Projects with API</h1>
      <UserList />
      <h2>Post Viewer</h2>
      <PostViewer />
      <WeatherApp />
      <GithubFinder />
    </>
  );
}
