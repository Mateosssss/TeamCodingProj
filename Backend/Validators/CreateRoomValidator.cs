using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using FluentValidation;
using ProjektZespołówka.DTOs.Create;

namespace ProjektZespołówka.Validators
{
    public class CreateRoomValidator : AbstractValidator<CreateRoomDto>
    {
        public CreateRoomValidator()
        {
            RuleFor(x => x.LevelId).NotEmpty().WithMessage("Level Id is required");
            RuleFor(x => x.Number).NotEmpty().WithMessage("Number is required");
            RuleFor(x => x.TechnicalName).NotEmpty().WithMessage("Technical Name is required");
            RuleFor(x => x.CoordinatesOnPlan).NotEmpty().WithMessage("Coordinates On Plan are required");
            RuleFor(x => x.InstallationWorkDescription).NotEmpty().WithMessage("Description is required");
            RuleFor(x => x.Documentation).NotEmpty().WithMessage("Documentation is required");
        }
    }
}