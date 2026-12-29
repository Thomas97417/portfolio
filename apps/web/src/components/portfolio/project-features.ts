import { m } from "@/paraglide/messages.js";

interface ProjectFeature {
  image: string;
  title: () => string;
  description: () => string;
}

export const projectFeatures = {
  "toma-stack": [
    {
      image: "workspace",
      title: m.portfolio_toma_workspace,
      description: m.portfolio_toma_workspace_description,
    },
    {
      image: "auth",
      title: m.portfolio_toma_auth,
      description: m.portfolio_toma_auth_description,
    },
    {
      image: "commands",
      title: m.portfolio_toma_commands,
      description: m.portfolio_toma_commands_description,
    },
  ],
  clik: [
    {
      image: "editor",
      title: m.portfolio_clik_editor,
      description: m.portfolio_clik_editor_description,
    },
    {
      image: "gallery",
      title: m.portfolio_clik_gallery,
      description: m.portfolio_clik_gallery_description,
    },
    {
      image: "challenge",
      title: m.portfolio_clik_challenge,
      description: m.portfolio_clik_challenge_description,
    },
  ],
  "easy-comics": [
    {
      image: "panels",
      title: m.portfolio_comics_panels,
      description: m.portfolio_comics_panels_description,
    },
    {
      image: "bubbles",
      title: m.portfolio_comics_bubbles,
      description: m.portfolio_comics_bubbles_description,
    },
    {
      image: "publishing",
      title: m.portfolio_comics_publishing,
      description: m.portfolio_comics_publishing_description,
    },
  ],
  "private-cloud": [
    {
      image: "send",
      title: m.portfolio_cloud_send,
      description: m.portfolio_cloud_send_description,
    },
    {
      image: "receive",
      title: m.portfolio_cloud_receive,
      description: m.portfolio_cloud_receive_description,
    },
    {
      image: "expiry",
      title: m.portfolio_cloud_expiry,
      description: m.portfolio_cloud_expiry_description,
    },
  ],
  "metadata-reader": [
    {
      image: "settings",
      title: m.portfolio_metadata_settings,
      description: m.portfolio_metadata_settings_description,
    },
    {
      image: "raw",
      title: m.portfolio_metadata_raw,
      description: m.portfolio_metadata_raw_description,
    },
    {
      image: "batch",
      title: m.portfolio_metadata_batch,
      description: m.portfolio_metadata_batch_description,
    },
  ],
  kscan: [
    {
      image: "jobs",
      title: m.portfolio_kscan_jobs,
      description: m.portfolio_kscan_jobs_description,
    },
    {
      image: "match",
      title: m.portfolio_kscan_match,
      description: m.portfolio_kscan_match_description,
    },
    {
      image: "tracking",
      title: m.portfolio_kscan_tracking,
      description: m.portfolio_kscan_tracking_description,
    },
  ],
  "the-page": [
    {
      image: "world",
      title: m.portfolio_page_world,
      description: m.portfolio_page_world_description,
    },
    {
      image: "word",
      title: m.portfolio_page_word,
      description: m.portfolio_page_word_description,
    },
    {
      image: "countries",
      title: m.portfolio_page_countries,
      description: m.portfolio_page_countries_description,
    },
  ],
} satisfies Record<string, ProjectFeature[]>;
