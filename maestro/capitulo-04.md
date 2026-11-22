# Capítulo 4: Invariancia por Inversión Modular y Anti-Conmutación de Dilataciones

## 4.1 El Operador Isométrico de Inversión Espacial
Sobre el espacio de Hilbert $\mathcal{H}_0 = L^2(J, dx)$ con $J = (0, \infty)$, consideramos la transformación involutiva inducida por la simetría de inversión sobre la recta real positiva.

### Definición 4.1 (Operador de Inversión $S$)
Se define el operador lineal $S: \mathcal{H}_0 \to \mathcal{H}_0$ para toda función $f \in \mathcal{H}_0$ mediante la expresión:
$$(S f)(x) := \frac{1}{x} f\left(\frac{1}{x}\right), \quad \text{casi en todo } x \in J.$$

---

## 4.2 Propiedades Espectrales y Anti-Conmutación con $D$
Establecemos la relación algebraica entre el operador de inversión $S$ y el generador infinitesimal de dilataciones $D$.

### Teorema 4.1 (Caracterización Unitaria y Anti-Conmutación de $S$)
El operador $S$ es una isometría unitaria autoadjunta ($S^* = S = S^{-1}$) en $\mathcal{H}_0$ que satisface la relación de anti-conmutación exacta sobre el dominio $\mathcal{D}(D_0) = C_c^\infty(J)$:
$$S D_0 + D_0 S = 0.$$
Asimismo, bajo la transformada de Mellin en la línea crítica $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$, la acción de $S$ equivale a la reflexión espectral:
$$(\mathcal{M}_{1/2} S f)(\gamma) = (\mathcal{M}_{1/2} f)(-\gamma), \quad \forall \gamma \in \mathbb{R}, \; \forall f \in L^2(J, dx).$$

#### Demostración
Para $f \in L^2(J, dx)$, mediante la sustitución de variable $y = 1/x$, $dx = y^{-2} dy$, verificamos la conservación estricta de la norma en el espacio de Hilbert:
$$\|S f\|^2_{\mathcal{H}_0} = \int_0^\infty \frac{1}{x^2} \left| f\left(\frac{1}{x}\right) \right|^2 dx = \int_0^\infty |f(y)|^2 dy = \|f\|^2_{\mathcal{H}_0}.$$
Dado que $S^2 f(x) = \frac{1}{x} (Sf)(1/x) = \frac{1}{x} x f(x) = f(x)$, se deduce formalmente que $S = S^{-1} = S^*$.

Para toda función de prueba $\varphi \in C_c^\infty(J)$, calculamos la derivada ordinaria del término $(S\varphi)(x)$:
$$\frac{d}{dx}(S\varphi)(x) = -\frac{1}{x^2} \varphi\left(\frac{1}{x}\right) - \frac{1}{x^3} \varphi'\left(\frac{1}{x}\right).$$
Sustituyendo este resultado directamente en la definición del operador de dilatación $D_0$:
$$(D_0 S \varphi)(x) = i x \left( -\frac{1}{x^2} \varphi\left(\frac{1}{x}\right) - \frac{1}{x^3} \varphi'\left(\frac{1}{x}\right) \right) + \frac{i}{2x} \varphi\left(\frac{1}{x}\right)$$
$$= -\frac{i}{x^2} \varphi'\left(\frac{1}{x}\right) - \frac{i}{2x} \varphi\left(\frac{1}{x}\right) = - \frac{1}{x} (D_0 \varphi)\left(\frac{1}{x}\right) = -(S D_0 \varphi)(x),$$
lo que demuestra la relación de anti-conmutación operatorial $S D_0 + D_0 S = 0$.

Finalmente, aplicando la transformada $\mathcal{M}_{1/2}$ sobre la función transformada $S f$ mediante el cambio de variable $u = 1/x$:
$$(\mathcal{M}_{1/2} S f)(\gamma) = \frac{1}{\sqrt{2\pi}} \int_0^\infty \frac{1}{x} f\left(\frac{1}{x}\right) x^{-\frac{1}{2} + i \gamma} \, dx = \frac{1}{\sqrt{2\pi}} \int_0^\infty f(u) u^{-\frac{1}{2} - i \gamma} \, du = (\mathcal{M}_{1/2} f)(-\gamma).$$
La involución unitaria $S$ genera así una simetría discreta reflexiva sobre el espacio espectral de Mellin en la línea crítica. ◼