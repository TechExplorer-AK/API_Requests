export function getRandomEmail(){
    return `user${Math.floor(Math.random()*1000)}@gmail.com`
}
export function getRandomPassword(){
    return `pass@${Math.floor(Math.random()*1000)}`
}
export function getRandomRepo(){
    return `repo_${Math.floor(Math.random()*1000)}`
}