package models

import (
	"errors"

	"gorm.io/gorm"
)

type SocialMedia string

const (
	INSTAGRAM  SocialMedia = "INSTAGRAM"
	YOUTUBE    SocialMedia = "YOUTUBE"
	LINKEDIN   SocialMedia = "LINKEDIN"
	TWITTER    SocialMedia = "TWITTER"
	ONLYFANS   SocialMedia = "ONLYFANS"
	GITHUB     SocialMedia = "GITHUB"
	FACEBOOK   SocialMedia = "FACEBOOK"
	TIKTOK     SocialMedia = "TIKTOK"
	SNAPCHAT   SocialMedia = "SNAPCHAT"
	REDDIT     SocialMedia = "REDDIT"
	DISCORD    SocialMedia = "DISCORD"
	TELEGRAM   SocialMedia = "TELEGRAM"
	WHATSAPP   SocialMedia = "WHATSAPP"
	PINTEREST  SocialMedia = "PINTEREST"
	TWITCH     SocialMedia = "TWITCH"
	SPOTIFY    SocialMedia = "SPOTIFY"
	SOUNDCLOUD SocialMedia = "SOUNDCLOUD"
	OTHER      SocialMedia = "OTHER"
)

type Link struct {
	gorm.Model

	UserID uint        `gorm:"not null;constraint:OnDelete:CASCADE;" json:"user_id"`
	Title  string      `gorm:"not null" json:"title"`
	Url    string      `gorm:"not null" json:"url"`
	Type   SocialMedia `gorm:"not null" json:"type"`
}

func (link SocialMedia) IsValidSocialMediaType() error {
	switch link {
	case
		INSTAGRAM,
		YOUTUBE,
		LINKEDIN,
		TWITTER,
		ONLYFANS,
		GITHUB,
		FACEBOOK,
		TIKTOK,
		SNAPCHAT,
		REDDIT,
		DISCORD,
		TELEGRAM,
		WHATSAPP,
		PINTEREST,
		TWITCH,
		SPOTIFY,
		SOUNDCLOUD,
		OTHER:
		return nil
	}
	return errors.New("invalid LinkType")
}
