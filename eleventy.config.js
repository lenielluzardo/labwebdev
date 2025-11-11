module.exports = function(eleventyConfig) {

    eleventyConfig.addPassthroughCopy("./src/_assets");
    eleventyConfig.addPassthroughCopy("./src/styles.css");

    return {
        dir: {
            input: "src",
            output: "public",
            layouts: "_layouts"
        }
    };
}