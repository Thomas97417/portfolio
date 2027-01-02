import { m } from "@/paraglide/messages.js";

function feature(image: string, title: () => string, description: () => string) {
  return { image, title, description };
}

export const projectFeatures = {
  "toma-stack": [
    feature("hero", m.portfolio_toma_hero, m.portfolio_toma_hero_description),
    feature("stack", m.portfolio_toma_stack, m.portfolio_toma_stack_description),
    feature("auth", m.portfolio_toma_auth, m.portfolio_toma_auth_description),
    feature("workspace", m.portfolio_toma_workspace, m.portfolio_toma_workspace_description),
    feature("edit", m.portfolio_toma_edit, m.portfolio_toma_edit_description),
    feature("commands", m.portfolio_toma_commands, m.portfolio_toma_commands_description),
  ],
  clik: [
    feature("hero", m.portfolio_clik_hero, m.portfolio_clik_hero_description),
    feature("editor", m.portfolio_clik_editor, m.portfolio_clik_editor_description),
    feature("palette", m.portfolio_clik_palette, m.portfolio_clik_palette_description),
    feature("camera", m.portfolio_clik_camera, m.portfolio_clik_camera_description),
    feature("gallery", m.portfolio_clik_gallery, m.portfolio_clik_gallery_description),
    feature("challenge", m.portfolio_clik_challenge, m.portfolio_clik_challenge_description),
  ],
  "easy-comics": [
    feature("hero", m.portfolio_comics_hero, m.portfolio_comics_hero_description),
    feature("creation", m.portfolio_comics_creation, m.portfolio_comics_creation_description),
    feature("script", m.portfolio_comics_script, m.portfolio_comics_script_description),
    feature("panels", m.portfolio_comics_panels, m.portfolio_comics_panels_description),
    feature("layers", m.portfolio_comics_layers, m.portfolio_comics_layers_description),
    feature("bubbles", m.portfolio_comics_bubbles, m.portfolio_comics_bubbles_description),
    feature("publishing", m.portfolio_comics_publishing, m.portfolio_comics_publishing_description),
  ],
  "private-cloud": [
    feature("hero", m.portfolio_cloud_hero, m.portfolio_cloud_hero_description),
    feature("send", m.portfolio_cloud_send, m.portfolio_cloud_send_description),
    feature("share", m.portfolio_cloud_share, m.portfolio_cloud_share_description),
    feature("receive", m.portfolio_cloud_receive, m.portfolio_cloud_receive_description),
    feature("expiry", m.portfolio_cloud_expiry, m.portfolio_cloud_expiry_description),
  ],
  "metadata-reader": [
    feature("hero", m.portfolio_metadata_hero, m.portfolio_metadata_hero_description),
    feature("drop", m.portfolio_metadata_drop, m.portfolio_metadata_drop_description),
    feature("settings", m.portfolio_metadata_settings, m.portfolio_metadata_settings_description),
    feature("raw", m.portfolio_metadata_raw, m.portfolio_metadata_raw_description),
    feature("clean", m.portfolio_metadata_clean, m.portfolio_metadata_clean_description),
    feature("batch", m.portfolio_metadata_batch, m.portfolio_metadata_batch_description),
  ],
  kscan: [
    feature("hero", m.portfolio_kscan_hero, m.portfolio_kscan_hero_description),
    feature("jobs", m.portfolio_kscan_jobs, m.portfolio_kscan_jobs_description),
    feature("offer", m.portfolio_kscan_offer, m.portfolio_kscan_offer_description),
    feature("company", m.portfolio_kscan_company, m.portfolio_kscan_company_description),
    feature("match", m.portfolio_kscan_match, m.portfolio_kscan_match_description),
    feature("tracking", m.portfolio_kscan_tracking, m.portfolio_kscan_tracking_description),
  ],
  "the-page": [
    feature("hero", m.portfolio_page_hero, m.portfolio_page_hero_description),
    feature("word", m.portfolio_page_word, m.portfolio_page_word_description),
    feature("write", m.portfolio_page_write, m.portfolio_page_write_description),
    feature("countries", m.portfolio_page_countries, m.portfolio_page_countries_description),
  ],
};
