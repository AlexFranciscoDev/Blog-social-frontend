import { Global } from './Global';

export const getPostImageUrl = (image) => {
    if (!image) return '/img/blog-post.svg';
    if (image.startsWith('http')) return image;
    return Global.url + 'post/postImage/' + image;
};

export const getProfileImageUrl = (image) => {
    if (!image || image === 'default.png') return Global.url + 'user/profileimage/default.jpg';
    if (image.startsWith('http')) return image;
    return Global.url + 'user/profileimage/' + image;
};
