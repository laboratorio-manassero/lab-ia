# Capítulo 4: Operador de Inversión Espacial y Simetría Espectral

## 4.1 Operador de Inversión Involutivo
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, introducimos el operador de inversión ponderada $S: L^2(J, dx) \to L^2(J, dx)$ definido para cada $f \in L^2(J, dx)$ por:
$$(Sf)(x) := \frac{1}{x} f\left(\frac{1}{x}\right), \quad \text{casi en todo } x \in J.$$

### Teorema 4.1 (Propiedades Unificadas del Operador de Inversión)
El operador $S$ es una involución unitaria autoadjunta sobre $L^2(J, dx)$, satisface la relación de anti-conmutación $S D_0 \varphi = -D_0 S \varphi$ para todo $\varphi \in C_c^\infty(J)$, y su representación en el espacio espectral mediante la transformada de Mellin $\mathcal{M}_{1/2}$ es la reflexión $\gamma \mapsto -\gamma$:
$$(\mathcal{M}_{1/2} S f)(\gamma) = (\mathcal{M}_{1/2} f)(-\gamma), \quad \forall \gamma \in \mathbb{R}, \; \forall f \in L^2(J, dx).$$

#### Demostración
Efectuando el cambio de variable $y = 1/x$, con $dx = -y^{-2} dy$, evaluamos la norma de $Sf$:
$$\|Sf\|^2 = \int_0^\infty \frac{1}{x^2} \left| f\left(\frac{1}{x}\right) \right|^2 dx = \int_\infty^0 y^2 |f(y)|^2 (-y^{-2} dy) = \int_0^\infty |f(y)|^2 dy = \|f\|^2.$$
Por lo tanto, $S$ es una isometría. Asimismo, $(S^2 f)(x) = \frac{1}{x} (Sf)(1/x) = \frac{1}{x} x f(x) = f(x)$, con lo que $S = S^{-1} = S^*$, demostrando que $S$ es autoadjunto y unitario.

Para probar la anti-conmutación con $D_0$, sea $\varphi \in C_c^\infty(J)$:
$$(S D_0 \varphi)(x) = \frac{1}{x} i \left( \frac{1}{x} \varphi'\left(\frac{1}{x}\right) + \frac{1}{2} \varphi\left(\frac{1}{x}\right) \right) = i \left( \frac{1}{x^2} \varphi'\left(\frac{1}{x}\right) + \frac{1}{2x} \varphi\left(\frac{1}{x}\right) \right).$$
Por otra parte, calculando la derivada del producto $(S\varphi)(x) = x^{-1} \varphi(x^{-1})$:
$$(D_0 S \varphi)(x) = i \left( x \frac{d}{dx} \left[ \frac{1}{x} \varphi\left(\frac{1}{x}\right) \right] + \frac{1}{2x} \varphi\left(\frac{1}{x}\right) \right) = i \left( -\frac{1}{x} \varphi\left(\frac{1}{x}\right) - \frac{1}{x^2} \varphi'\left(\frac{1}{x}\right) + \frac{1}{2x} \varphi\left(\frac{1}{x}\right) \right).$$
Sumando ambas expresiones se obtiene $(S D_0 \varphi)(x) + (D_0 S \varphi)(x) = 0$, es decir, $S D_0 = -D_0 S$.

Finalmente, aplicando la transformada de Mellin $\mathcal{M}_{1/2}$ a $Sf$ mediante la sustitución $x = 1/u$:
$$(\mathcal{M}_{1/2} Sf)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \frac{1}{x} f\left(\frac{1}{x}\right) x^{-\frac{1}{2} + i\gamma} dx = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(u) u^{-\frac{1}{2} - i\gamma} du = (\mathcal{M}_{1/2} f)(-\gamma).$$
La involución $S$ actúa como el operador de reflexión espectral en el dominio dual de Mellin, preservando la estructura isométrica sobre la línea crítica. ◼