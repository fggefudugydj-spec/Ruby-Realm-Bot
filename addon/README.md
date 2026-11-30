# Ruby Realm Add-On (Bedrock)

This add-on adds Ruby as a tameable wolf-style companion to an existing Minecraft Bedrock world.

## Install

1. Download the `Ruby-Realm.mcaddon` artifact from the latest successful **Build Ruby Realm Add-On** GitHub Actions run.
2. Open the downloaded file on Android with Minecraft.
3. In the world settings, open **Behavior Packs** and activate **Ruby Realm - Behavior Pack**.
4. Open **Resource Packs** and activate **Ruby Realm - Resource Pack**.
5. Enter the world and use the command below.

## Spawn Ruby

Enable cheats for the world, then run:

```mcfunction
/summon ruby:companion
```

Hold a bone and interact with Ruby to tame it. Once tamed, Ruby follows its owner. Use the sit interaction to make Ruby stay.

## Notes

- This is a Bedrock add-on, not a separate online player or a Node.js bot.
- It is designed to be imported into an existing world.
- The first build uses the vanilla wolf model and texture; a custom Ruby skin can be added later.
- Keep a backup of the world before enabling a new add-on.
