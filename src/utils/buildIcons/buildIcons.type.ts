export type TBuildIconsFiles = string[]

export type TBuildIconsGenerateSVGSpriteParams = {
  files: TBuildIconsFiles
  inputDir: string
}

export type TBuildIconsGenerateSVGSprite = (params: TBuildIconsGenerateSVGSpriteParams) => Promise<string>

export type TBuildIconsGenerateTypeParams = {
  names: string[]
}

export type TBuildIconsGenerateType = (params: TBuildIconsGenerateTypeParams) => Promise<string>
