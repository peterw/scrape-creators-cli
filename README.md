# ScrapeCreators CLI

A minimal CLI for the ScrapeCreators API.

## Install

```bash
npm install -g .
# or for local dev
npm link
```

## Usage

```bash
scrapecreators --help
```

### Request

```bash
scrapecreators request /v1/tiktok/profile --query handle=iamsydneythomas
```

### Credit balance

```bash
scrapecreators credit-balance
```

## Configuration

- API key: set `SCRAPECREATORS_API_KEY` or pass `--api-key`.
- Base URL: pass `--base-url` if you need a non-default environment.

## Command reference

### `request`

```bash
scrapecreators request <path> [options]
```

Options:
- `--api-key <key>` API key (or set `SCRAPECREATORS_API_KEY`)
- `--base-url <url>` Base URL (default: `https://api.scrapecreators.com`)
- `--method <verb>` HTTP method (default: `GET`)
- `--query <k=v>` Query param (repeatable)
- `--header <k:v>` Extra header (repeatable)
- `--body <json>` Request body (for non-GET)
- `--pretty` Pretty-print JSON responses
- `--timeout <ms>` Abort after timeout (ms)

### `credit-balance`

```bash
scrapecreators credit-balance [options]
```

Options:
- `--api-key <key>` API key (or set `SCRAPECREATORS_API_KEY`)
- `--base-url <url>` Base URL (default: `https://api.scrapecreators.com`)
- `--pretty` Pretty-print JSON responses
- `--timeout <ms>` Abort after timeout (ms)

## Examples

```bash
# TikTok profile
scrapecreators request /v1/tiktok/profile --query handle=iamsydneythomas --pretty

# Instagram profile
scrapecreators request /v1/instagram/profile --query username=natgeo --pretty

# YouTube channel by handle
scrapecreators request /v1/youtube/channel --query handle=@OpenAI --pretty

# Add a custom header
scrapecreators request /v1/twitter/profile --query handle=jack --header "x-client: my-app"
```

## API Endpoints (from docs.scrapecreators.com, extracted 2026-01-30)

All endpoints are under the base URL: `https://api.scrapecreators.com`.

### TikTok
- GET /v1/tiktok/profile — Profile
- GET /v1/tiktok/user/audience — User's Audience Demographics
- GET /v3/tiktok/profile/videos — Profile Videos
- GET /v2/tiktok/video — Video Info
- GET /v1/tiktok/video/transcript — Transcript
- GET /v1/tiktok/user/live — TikTok Live
- GET /v1/tiktok/video/comments — Comments
- GET /v1/tiktok/user/following — Following
- GET /v1/tiktok/user/followers — Followers
- GET /v1/tiktok/search/users — Search Users
- GET /v1/tiktok/search/hashtag — Search by Hashtag
- GET /v1/tiktok/search/keyword — Search by Keyword
- GET /v1/tiktok/search/top — Top Search
- GET /v1/tiktok/songs/popular — Get popular songs
- GET /v1/tiktok/creators/popular — Get popular creators
- GET /v1/tiktok/videos/popular — Get popular videos
- GET /v1/tiktok/hashtags/popular — Get popular hashtags
- GET /v1/tiktok/song — Get Song Details
- GET /v1/tiktok/song/videos — TikToks using Song
- GET /v1/tiktok/get-trending-feed — Trending Feed

### TikTok Shop
- GET /v1/tiktok/shop/search — Shop Search
- GET /v1/tiktok/shop/products — Shop Products
- GET /v1/tiktok/product — Product Details

### Instagram
- GET /v1/instagram/profile — Profile
- GET /v1/instagram/basic-profile — Basic Profile
- GET /v2/instagram/user/posts — Posts
- GET /v1/instagram/post — Post/Reel Info
- GET /v2/instagram/media/transcript — Transcript
- GET /v2/instagram/reels/search — Search Reels
- GET /v2/instagram/post/comments — Comments
- GET /v1/instagram/user/reels — Reels
- GET /v1/instagram/user/highlights — Story Highlights
- GET /v1/instagram/user/highlight/detail — Highlights Details
- GET /v1/instagram/song/reels — Reels using Song
- GET /v1/instagram/user/embed — Embed HTML

### YouTube
- GET /v1/youtube/channel — Channel Details
- GET /v1/youtube/channel-videos — Channel Videos
- GET /v1/youtube/channel/shorts — Channel Shorts
- GET /v1/youtube/video — Video/Short Details
- GET /v1/youtube/video/transcript — Transcript
- GET /v1/youtube/search — Search
- GET /v1/youtube/search/hashtag — Search by Hashtag
- GET /v1/youtube/video/comments — Comments
- GET /v1/youtube/shorts/trending — Trending Shorts
- GET /v1/youtube/playlist — Playlist
- GET /v1/youtube/community-post — Community Post Details

### LinkedIn
- GET /v1/linkedin/profile — Person's Profile
- GET /v1/linkedin/company — Company Page
- GET /v1/linkedin/post — Post

### Facebook
- GET /v1/facebook/profile — Profile
- GET /v1/facebook/profile/reels — Profile Reels
- GET /v1/facebook/profile/photos — Profile Photos
- GET /v1/facebook/profile/posts — Profile Posts
- GET /v1/facebook/group/posts — Facebook Group Posts
- GET /v1/facebook/post — Post
- GET /v1/facebook/post/transcript — Transcript
- GET /v1/facebook/post/comments — Comments

### Facebook Ad Library
- GET /v1/facebook/adLibrary/ad — Ad Details
- GET /v1/facebook/adLibrary/search/ads — Search
- GET /v1/facebook/adLibrary/company/ads — Company Ads
- GET /v1/facebook/adLibrary/search/companies — Search for Companies

### Google Ad Library
- GET /v1/google/company/ads — Company Ads
- GET /v1/google/ad — Ad Details
- GET /v1/google/adLibrary/advertisers/search — Advertiser Search

### LinkedIn Ad Library
- GET /v1/linkedin/ads/search — Search Ads
- GET /v1/linkedin/ad — Ad Details

### Twitter
- GET /v1/twitter/profile — Profile
- GET /v1/twitter/user-tweets — User Tweets
- GET /v1/twitter/tweet — Tweet Details
- GET /v1/twitter/tweet/transcript — Transcript
- GET /v1/twitter/community — Community
- GET /v1/twitter/community/tweets — Community Tweets

### Reddit
- GET /v1/reddit/subreddit/details — Subreddit Details
- GET /v1/reddit/subreddit — Subreddit Posts
- GET /v1/reddit/post/comments — Post Comments
- GET /v1/reddit/search — Search
- GET /v1/reddit/ads/search — Search Ads
- GET /v1/reddit/ad — Get Ad

### Truth Social
- GET /v1/truthsocial/profile — Profile
- GET /v1/truthsocial/user/posts — User Posts
- GET /v1/truthsocial/post — Post

### Threads
- GET /v1/threads/profile — Profile
- GET /v1/threads/user/posts — Posts
- GET /v1/threads/post — Post
- GET /v1/threads/search/users — Search Users

### Bluesky
- GET /bluesky/profile — Profile
- GET /bluesky/user/posts — Posts
- GET /bluesky/post — Post

### Pinterest
- GET /v1/pinterest/search — Search
- GET /v1/pinterest/pin — Pin
- GET /v1/pinterest/user/boards — User Boards
- GET /v1/pinterest/board — Board

### Google
- GET /v1/google/search — Search

### Twitch
- GET /v1/twitch/profile — Profile
- GET /v1/twitch/clip — Clip

### Kick
- GET /v1/kick/clip — Clip

### Snapchat
- GET /v1/snapchat/profile — User Profile

### Linktree
- GET /v1/linktree — Linktree page

### Komi
- GET /v1/komi — Komi page

### Pillar
- GET /v1/pillar — Pillar page

### Linkbio
- GET /v1/linkbio — Linkbio page

### Amazon Shop
- GET /v1/amazon/shop — Amazon Shop page

### Age and Gender
- GET /v1/detect-age-gender — Get Age and Gender

### Scrape Creators
- GET /v1/credit-balance — Get credit balance

### Linkme
- GET /v1/linkme — Profile

## Notes

If ScrapeCreators publishes an `llms.txt` or an OpenAPI spec, share it and I can keep this list in sync automatically.

