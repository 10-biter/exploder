
namespace player {



    //% block
    export function explode(player:string): void {
        mobs.spawn(PRIMED_TNT, pos(0, 0, 0))
        mobs.kill(mobs.playerByName(player))
    }
}